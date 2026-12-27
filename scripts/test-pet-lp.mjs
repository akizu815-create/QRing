// Test the actual exported site using the standard runner's preinstalled Chrome.
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
const profile=await mkdtemp(join(tmpdir(),'qring-pet-lp-'));
const server=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1','--directory','out'],{stdio:'ignore'});
const chrome=spawn(process.env.CHROME_BIN || 'google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--remote-debugging-port=9222','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const poll=async(fn,description)=>{for(let i=0;i<100;i++){try{const r=await fn();if(r)return r;}catch{}await delay(200);}throw Error('Timeout: '+description);};
let ws;
try {
 const target=await poll(async()=>{const tabs=await(await fetch('http://127.0.0.1:9222/json/list')).json();return tabs.find(x=>x.type==='page');},'Chrome startup');
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{ws.addEventListener('open',resolve,{once:true});ws.addEventListener('error',reject,{once:true});});
 let serial=0;const pending=new Map();
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const {resolve,reject}=pending.get(m.id);pending.delete(m.id);m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result);}});
 const cmd=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const ev=async(expression)=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
 await cmd('Page.enable');await cmd('Runtime.enable');
 // Avoid triggering real analytics or sending any external form data in CI.
 await cmd('Network.enable');await cmd('Network.setBlockedURLs',{urls:['*googletagmanager.com*','*google-analytics.com*','*fonts.googleapis.com*','*fonts.gstatic.com*']});
 for(const width of [375,390,430,1280]){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width<768});
  await cmd('Page.navigate',{url:'http://127.0.0.1:8765/use-cases/pets/'});
  await poll(()=>ev("document.readyState==='complete'&&!!document.querySelector('.pet-lp')"),'pet page');
  const metrics=await ev(`(() => {
   const q=s=>document.querySelector(s),rect=e=>e.getBoundingClientRect();
   const [left,right]=q('.tag-duo').children;
   const [p1,p2]=q('.price-cards').children;
   return {viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,
    canonical:q('link[rel=canonical]').href,hero:rect(q('.hero-photo img')).width,
    heroGrid:getComputedStyle(q('.hero-grid')).display,compare:Math.abs(rect(left).top-rect(right).top)<2,
    brandHeader:!!q('.pet-brand-header'),globalHeader:getComputedStyle(q('body > header')).display,stepImages:q('.steps').querySelectorAll('img').length,productPhotos:q('.tag-duo').querySelectorAll('img').length,priceDetails:!!q('.price-details'),prices:Math.abs(rect(p1).top-rect(p2).top)<2,heroCta:rect(q('.hero .btn')).width,
    survey:q('[data-pet-survey-link=pets]').href,video:q('video').getAttribute('src'),preload:q('video').preload,
    structured:JSON.parse(q('script[type="application/ld+json"]').textContent)['@graph'].some(x=>x['@type']==='WebPage'&&x.url==='https://www.qring.jp/use-cases/pets/'),
    footer:!!q('body > footer[data-pet-footer=true]'),footerCount:document.querySelectorAll('body > footer').length,
    footerLinks:[...q('body > footer').querySelectorAll('a')].map(a=>[a.textContent.trim(),a.getAttribute('href')]),
    footerContact:!!q('footer [data-contact-link=footer]'),footerCopyright:q('body > footer').textContent.includes('QRing Inc. All Rights Reserved.'),
    sources:[...q('.pet-lp').querySelectorAll('a')].filter(a=>a.href.includes('env.go.jp')).length,
    clipped:[...q('.pet-lp').querySelectorAll('.tag-duo article,.price-cards article,.features article,.step')].filter(e=>e.scrollWidth>e.clientWidth+2).map(e=>e.className)
   };
  })()`);
  console.log(width,JSON.stringify(metrics));
  assert.ok(metrics.viewport<=width&&metrics.viewport>=width-20,'viewport size');
  assert.ok(metrics.scroll<=metrics.viewport+1,'horizontal overflow');
  assert.equal(metrics.h1,1);assert.equal(metrics.canonical,'https://www.qring.jp/use-cases/pets/');assert.ok(metrics.structured);
  assert.ok(metrics.brandHeader&&metrics.globalHeader==='none'&&metrics.stepImages===0&&metrics.productPhotos===2&&metrics.priceDetails);
  assert.ok(metrics.compare&&metrics.prices,'side-by-side compare and prices');
  assert.equal(metrics.clipped.length,0,'clipped cards');
  assert.ok(metrics.footer&&metrics.footerCount===1&&metrics.footerContact&&metrics.footerCopyright,'pet-only compact footer');
  assert.deepEqual(metrics.footerLinks,[['公式ホームページ','/'],['お問い合わせ','https://axb.qring.jp/contact'],['利用規約','/terms/'],['プライバシーポリシー','/privacy/']]);
  if(width<768){assert.equal(metrics.heroGrid,'grid');assert.ok(metrics.heroCta>=width-50);}
  assert.ok(metrics.hero>0);assert.ok(metrics.sources>=4);
  assert.ok(metrics.survey.includes('docs.google.com/forms/d/e/1FAIpQLSdvOXFd-VyGCZvC3b1kio4N3lzDuXI3qqTCFXtzEO2BJam5ZA/viewform'));
  assert.equal(metrics.video,'/videos/pets/tsunagaru-qr-pet-web.mp4');assert.equal(metrics.preload,'none');
  await ev("document.querySelector('.tag-product-photo').scrollIntoView(); true");
  await poll(()=>ev("[...document.querySelectorAll('.tag-product-photo img')].every(i=>i.naturalWidth>0)"),'product photos');
  await ev("document.querySelector('.cat-photo img').scrollIntoView(); true");
  await poll(()=>ev("document.querySelector('.cat-photo img').naturalWidth>0"),'cat photo');
  await ev("document.querySelector('.hero .btn').click(); true");
  await poll(()=>ev("location.hash==='#pet-survey-heading'"),'release CTA');
  await ev("document.querySelector('.optional-cm summary').scrollIntoView(); true");
  const media=await ev("document.querySelector('video').canPlayType('video/mp4')");
  console.log('mobile/desktop layout and release anchor passed; native MP4 capability:',media);
  await cmd('Page.navigate',{url:'http://127.0.0.1:8765/'});
  await poll(()=>ev("document.readyState==='complete'&&location.pathname==='/'&&!!document.querySelector('footer nav[aria-label=フッターナビゲーション]')"),'normal homepage footer');
  assert.ok(await ev("!document.querySelector('[data-pet-footer]')&&!!document.querySelector('footer nav[aria-label=法務情報]')"),'shared footer remains on homepage');
 }
} finally {ws?.close();chrome.kill();server.kill();await delay(350);await rm(profile,{recursive:true,force:true}).catch(()=>{});}

