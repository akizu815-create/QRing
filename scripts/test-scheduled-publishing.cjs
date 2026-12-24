const assert=require('node:assert/strict'),fs=require('node:fs');
const {selectReleased,publicationInstant,timestamp}=require('../src/lib/columns/releasePolicy.js');
const {checkPacket,monthlyInventory}=require('./column-month.cjs');
const existing=JSON.parse(fs.readFileSync('src/content/columns/published.json'));
for(const a of existing)if(a.image){
 const actual=require('./column-image-size.cjs')(fs.readFileSync('public'+a.image.src));
 assert.deepEqual(actual,[a.image.width,a.image.height],a.slug+': stored illustration dimensions');
}
function article(day,index=day){const a=structuredClone(existing[0]);delete a.contentFormat;delete a.approvalRecord;
 return {...a,id:'private-schedule-test-'+index,slug:'private-schedule-test-'+index,title:'PRIVATE_SCHEDULE_TEST_'+index,seoTitle:'PRIVATE_SCHEDULE_TEST_'+index,
 summary:'PRIVATE_SCHEDULE_SUMMARY_'+index,introduction:[],sections:[{id:'test',title:'Test-only fixture',blocks:[{type:'paragraph',text:'PRIVATE_SCHEDULE_BODY_'+index}]}],
 status:'scheduled',publicationPending:false,publishedAt:`2026-12-${String(day).padStart(2,'0')}`,publishedTimestamp:`2026-12-${String(day).padStart(2,'0')}T08:00:00+09:00`,editionDate:`2026-12-${String(day).padStart(2,'0')}`,updatedAt:null,
 contentRevision:1,approvalRevision:1,relatedArticleIds:[],relatedLinks:[],relatedService:null,claims:[],validationResults:[{check:'test-fixture-only',passed:true}]};}
for(const instant of ['2026-12-01T08:00:00+09:00','2027-01-01T00:00:00+09:00','2026-12-01T00:00:00+09:00','2026-12-01T00:00:00Z']){
 const a={...article(1),publishedAt:instant.slice(0,10),publishedTimestamp:instant};const at=timestamp(instant);
 const evidence={[a.id]:instant};
 for(const delta of [-86400000,-1,0,1]) {
  assert.equal(selectReleased([a],at+delta,false,{}).length,0,'A reservation never releases on elapsed time alone');
  assert.equal(selectReleased([a],at+delta,false,evidence).length,delta<0?0:1,instant+' '+delta);
 }
 assert.equal(selectReleased([{...a,status:'draft',approvalRevision:null}],at+86400000,false,evidence).length,0);
 assert.equal(selectReleased([{...a,publicationPending:true}],at+86400000,false,evidence).length,0);
 assert.throws(()=>selectReleased([{...a,approvalRevision:null}],at,false,evidence),/approval/);
 assert.throws(()=>selectReleased([{...a,validationResults:[{check:'bad',passed:false}]}],at,false,evidence),/quality/);
}
assert.throws(()=>timestamp('2026-12-01'),/timezone/);
assert.throws(()=>publicationInstant({...article(1),publishedTimestamp:'2026-12-01T08:00:00'}),/timezone/);
assert.throws(()=>publicationInstant({...article(1),publishedAt:'2026-02-30',publishedTimestamp:undefined}),/date/);
assert.equal(selectReleased([],Date.now()).length,0);
const previewOnly={...article(1),status:'approved',publicationPending:true};
assert.equal(selectReleased([previewOnly],timestamp('2026-11-28T00:00:00Z')).length,0);
assert.equal(selectReleased([previewOnly],timestamp('2026-11-28T00:00:00Z'),true).length,1);
assert.equal(selectReleased([{...article(1),publicationPending:true}],timestamp('2026-12-02T00:00:00Z'),true).length,0,'Scheduled holds are not preview approvals');
assert.equal(selectReleased([article(1)],timestamp('2026-11-28T00:00:00Z'),true).length,0,'Scheduled dates remain gated in preview');
const {state}=require('./column-publication-state.cjs');
assert.equal(state([previewOnly],'2026-11-28T00:00:00Z','test').articles.length,0);
assert.equal(state([previewOnly],'2026-11-28T00:00:00Z','test',process.cwd(),true).environment,'preview');
const two=[article(1),article(1,99)];
const evidence=Object.fromEntries(two.map(a=>[a.id,a.publishedTimestamp]));
assert.equal(selectReleased(two,timestamp('2026-12-01T08:00:00+09:00'),false,evidence).length,2);
assert.equal(selectReleased(two,timestamp('2026-12-02T09:00:00+09:00'),false,{}).length,0);
assert.throws(()=>selectReleased([two[0],two[0]],Date.parse('2027-01-01'),false,evidence),/duplicate/);
const month=Array.from({length:31},(_,i)=>{const a=article(i+1);return {...a,publishedTimestamp:a.publishedAt+'T00:00:00.000+09:00'};});
assert.deepEqual(checkPacket(month,'2026-12',existing),{month:'2026-12',articles:31,dates:31,images:31,uniqueImages:1,approvedArticles:31,scheduledArticles:31,missingDates:[],duplicateDates:[],missingTimestamps:[],duplicateTimestamps:[],nonDefaultTimes:[],reviewFieldsConsistent:true});
assert.throws(()=>checkPacket([{...month[0],image:{...month[0].image,width:1}},...month.slice(1)],'2026-12',existing),/Image dimensions/);
assert.throws(()=>checkPacket(month.slice(1),'2026-12',existing),/Missing scheduled/);
assert.throws(()=>checkPacket([{...month[0],status:'draft'},...month.slice(1)],'2026-12',existing),/scheduled/);
assert.throws(()=>checkPacket([{...month[0],approvalRevision:null},...month.slice(1)],'2026-12',existing),/Unapproved/);
assert.throws(()=>checkPacket([month[0],...month],'2026-12',existing),/Duplicate/);
assert.throws(()=>checkPacket([...month,article(1,99)],'2026-12',existing),/duplicate\/non-midnight/);
assert.throws(()=>checkPacket([{...month[0],publishedTimestamp:'2026-12-01T09:00:00+09:00'},...month.slice(1)],'2026-12',existing),/non-midnight/);
const inventory=monthlyInventory([{...month[0],image:undefined,approvalRevision:null,publicationPending:true,publishedTimestamp:undefined},...month.slice(1)],'2026-12');
assert.equal(inventory.images,30);assert.equal(inventory.approvedArticles,30);assert.equal(inventory.scheduledArticles,30);assert.equal(inventory.missingTimestamps.length,1);
console.log('Scheduled publishing: JST/UTC/day/month/year boundaries, recorded releases, overdue reservations, holds, invalid clocks/approvals and complete December packet passed. No real article was created or published.');
