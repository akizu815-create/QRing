// Test date semantics and release safety; no production clock/config mutations.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),ts=require('typescript'),assert=require('node:assert/strict');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'qring-seo-additions-'));
try {
  for(const name of ['types','sitemapDate'])fs.writeFileSync(path.join(tmp,name+'.js'),ts.transpileModule(fs.readFileSync('src/lib/columns/'+name+'.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText);
  const {articleSitemapLastModified}=require(path.join(tmp,'sitemapDate.js'));
  assert.equal(articleSitemapLastModified({publishedAt:'2026-11-01',publishedTimestamp:'2026-11-01T08:00:00+09:00',updatedAt:'2026-11-28',reviewedAt:'2026-11-29'}),'2026-11-28');
  assert.equal(articleSitemapLastModified({publishedAt:'2026-11-01',publishedTimestamp:'2026-11-01T08:00:00+09:00',updatedAt:null,reviewedAt:'2026-11-29'}),'2026-11-01T08:00:00+09:00');
  assert.equal(articleSitemapLastModified({publishedAt:'2026-11-01',updatedAt:'2026-10-01'}),'2026-11-01');
  const picks=require('../src/config/serviceColumnPicks.json'),registry=require('../src/content/columns/published.json');
  const {selectReleased,publicationInstant}=require('../src/lib/columns/releasePolicy.js');
  const calls=registry.find(a=>a.slug==='number-private-calls');
  const callsAt=publicationInstant(calls);
  for(const time of ['2026-11-07T08:00:00+09:00','2026-11-29T13:00:00+09:00',new Date(callsAt-1).toISOString(),new Date(callsAt).toISOString(),'2027-01-01T00:00:00+09:00']) {
    const published=selectReleased(registry,Date.parse(time));
    for(const [page,pick] of Object.entries(picks)) {
      assert(pick.slugs.length>=2&&pick.slugs.length<=4);assert.equal(new Set(pick.slugs).size,pick.slugs.length);
      assert(pick.slugs.every(slug=>registry.some(a=>a.slug===slug)),page);
      const visible=pick.slugs.map(slug=>published.find(a=>a.slug===slug)).filter(Boolean);
      assert(visible.length<=4,page);
      if(Date.parse(time)>=Date.parse('2026-11-29T00:00:00+09:00'))assert(visible.length>=2,page);
      if(page==='/service/')assert.equal(visible.some(a=>a.slug==='number-private-calls'),Date.parse(time)>=callsAt);
      assert(visible.every(a=>!a.publicationPending&&Date.parse(a.publishedTimestamp??a.publishedAt+'T00:00:00+09:00')<=Date.parse(time)));
    }
  }
  console.log('Sitemap dates use recorded content dates; 6 curated page link sets retain release guards.');
} finally {fs.rmSync(tmp,{recursive:true,force:true});}
