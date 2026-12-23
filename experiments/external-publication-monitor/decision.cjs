// Offline design model only. No network, credentials, Cron, persistence or deploy.
// A future Worker must obtain authenticated/fresh observations and persist an
// intent atomically before invoking the existing deploy.yml workflow.
const crypto = require('node:crypto');
const {selectReleased, publicationInstant} = require('../../src/lib/columns/releasePolicy.js');
const minute = 60_000;
function decide(input) {
  const {now, records, sourceSha, policyMatches, runsComplete, runs, live, previous} = input;
  const hold = reason => ({action:'hold', reason, alert:true});
  if (!Number.isFinite(now)) return hold('invalid clock');
  if (!/^[a-f0-9]{40}$/.test(sourceSha || '') || !policyMatches) return hold('source/policy unverified');
  if (!runsComplete || !Array.isArray(runs)) return hold('run inventory incomplete');
  let due;
  try { due = selectReleased(records, now); }
  catch { return hold('source approval/quality/identity invalid'); }
  const expected = due.map(a => ({slug:a.slug, revision:a.contentRevision})).sort((a,b)=>a.slug.localeCompare(b.slug));
  const key = crypto.createHash('sha256').update(JSON.stringify([sourceSha,expected])).digest('hex');
  if (!live || !Number.isFinite(live.observedAt) || now-live.observedAt>2*minute || live.observedAt>now) return hold('live observation stale or unavailable');
  if (!Array.isArray(live.articles)) return hold('invalid live snapshot');
  const allowed = new Set(expected.map(a=>a.slug));
  if (live.articles.some(a=>!allowed.has(a.slug))) return hold('unexpected/future article exposure');
  if (live.verified && live.sourceSha===sourceSha && live.futureDenied && JSON.stringify(live.articles)===JSON.stringify(expected)) return {action:'noop',reason:'live due content verified',key};
  const active = runs.filter(r=>r.head_branch==='main' && r.path==='.github/workflows/deploy.yml' && r.status!=='completed');
  if (active.length) return {action:'wait',reason:'publisher active or queued',alert:active.some(r=>now-Date.parse(r.created_at)>20*minute),key};
  if (!live.repairableMismatch) return hold('network/content failure not established as repairable');
  const newest = due.length ? Math.max(...due.map(publicationInstant)) : -Infinity;
  if (now-newest < 7*minute) return {action:'wait',reason:'normal publication grace',key};
  if (previous?.key===key) {
    if (!Number.isFinite(previous.requestedAt) || previous.requestedAt>now) return hold('invalid intent clock');
    if (now-previous.requestedAt < 10*minute) return {action:'wait',reason:'dispatch visibility/cooldown',key};
    if (previous.attempts>=2) return hold('recovery budget exhausted');
    if (!previous.outcomeKnown) return hold('prior dispatch outcome uncertain');
  }
  return {action:'request-dispatch',key,ref:'main',inputs:{force_rebuild:false},
    reason:'verified due mismatch; persist intent and recheck runs/main before request'};
}
module.exports={decide};
