// Translate the existing publisher's Git commits into build input. No state is written.
const {execFileSync} = require('node:child_process');
const {isDeepStrictEqual} = require('node:util');
const {selectReleased} = require('../src/lib/columns/releasePolicy.js');

const registry = 'src/content/columns/published.json';
// These 31 articles were verified on GitHub Pages in Actions run 46461779798.
const baseline = '7623af155019d98cae139adda17a9773e95ec101';
const verifiedAt = Date.parse('2026-11-30T16:27:51.406548Z');

function git(...args) {
  return execFileSync('git', args, {encoding:'utf8'}).trim();
}
function records(ref) {
  return JSON.parse(git('show', ref + ':' + registry));
}

function recordedReleases(ref = 'HEAD') {
  git('merge-base', '--is-ancestor', baseline, ref);
  const original = records(baseline);
  const legacyReleases = Object.fromEntries(original.filter(a => a.status === 'scheduled')
    .map(a => [a.id, a.publishedTimestamp]));
  const initiallyPublished = selectReleased(original, verifiedAt, false, legacyReleases);
  if (initiallyPublished.length !== 31) throw new Error('Unexpected verified column baseline');
  const releases = new Map(initiallyPublished.filter(a => a.status === 'scheduled')
    .map(a => [a.id, a.publishedTimestamp]));

  for (const sha of git('rev-list', '--first-parent', '--reverse', '--full-history', baseline+'..'+ref, '--', registry).split('\n').filter(Boolean)) {
    if (git('diff', '--name-only', sha+'^1', sha) !== registry) continue;
    const previous = records(sha+'^1');
    const current = records(sha);
    if (previous.length !== current.length) continue;
    const changed = current.flatMap((article, i) => isDeepStrictEqual(article, previous[i]) ? [] : [[previous[i], article]]);
    if (changed.length !== 1) continue;
    const [old, article] = changed[0];
    const {publishedTimestamp: time, publishedAt: day, slug, title} = article;
    if (article.status !== 'scheduled' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:00\+09:00$/.test(time)
        || !isDeepStrictEqual({...old, publishedTimestamp: time}, article)) continue;
    const [committedAt, subject] = git('show', '-s', '--format=%cI%n%s', sha).split('\n');
    const minute = time.slice(11,16);
    const at = Date.parse(committedAt);
    if (!time.startsWith(day+'T') || at < Date.parse(time) || at >= Date.parse(day+'T00:00:00+09:00')+86400000) continue;
    if (subject !== `Publish column ${slug} at ${day} ${minute}`
        && subject !== `${day} コラム「${title}」の公開時刻を ${minute} に変更`) continue;
    releases.set(article.id, time);
  }
  return Object.fromEntries(releases);
}

if (require.main === module) console.log(JSON.stringify(recordedReleases(process.argv[2])));
module.exports = { recordedReleases };
