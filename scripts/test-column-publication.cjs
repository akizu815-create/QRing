// Exercise the real pure TS guards without adding a test runtime dependency.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const ts = require('typescript');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qring-column-test-'));
try {
  for (const name of ['types', 'publication', 'navigation']) {
    fs.writeFileSync(path.join(tmp, name + '.js'), ts.transpileModule(fs.readFileSync(path.join('src/lib/columns', name + '.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText);
  }
fs.copyFileSync('src/lib/columns/releasePolicy.js', path.join(tmp, 'releasePolicy.js'));
  const { selectPublishedArticles, toArticleCard, validateArticle } = require(path.join(tmp, 'publication.js'));
  const { latestArticles, columnPageCount, columnListPath, relatedArticles } = require(path.join(tmp, 'navigation.js'));
  assert.equal(columnPageCount(23), 3);
  assert.equal(columnListPath(1), '/column/');
  assert.equal(columnListPath(2), '/column/page/2/');
  assert.equal(columnListPath(2, '/column/audience/municipal/'), '/column/audience/municipal/page/2/');
  const { CATEGORIES, AUDIENCES, articlePublicationDate, articleDisplayDate, comparePublicationDates, articlePublishedTime, articleModifiedTime } = require(path.join(tmp, 'types.js'));
  const records = JSON.parse(fs.readFileSync('src/content/columns/published.json', 'utf8'));
  const suppliedBatch = [
    ['dementia-early-signs', '2026-11-03', 'elderly-dementia'],
    ['senior-care-facility-types', '2026-11-04', 'family-care'],
    ['school-contact-list-privacy', '2026-11-05', 'privacy-life'],
  ];
  assert.equal(new Set(records.map(a => a.slug)).size, records.length, 'No duplicate registered URLs');
  for (const [slug, editionDate, category] of suppliedBatch) {
    const a = records.find(a => a.slug === slug);
    const source = fs.readFileSync(a.approvalRecord.sourceFile, 'utf8');
    assert(source.includes('# ' + a.title));
    // Full exact block/source projection and the original receipts are checked below.
    assert.equal(require('node:crypto').createHash('sha256').update(source).digest('hex'), a.approvalRecord.sha256);
    assert.equal(a.editionDate, editionDate);
    assert.equal(a.category, category);
    assert.equal(a.cta, 'none');
    assert.equal(a.relatedService, null);
    assert.equal(a.reviewedAt, '2026-11-28', 'Actual editorial review, not a named medical expert review');
    assert.equal(a.approvalRecord.approvedOn, undefined);
    const pending = { ...a, status: 'approved', publicationPending: true };
    assert.equal(selectPublishedArticles([pending], Date.parse('2099-01-01')).length, 0);
    assert.equal(selectPublishedArticles([pending], Date.parse('2026-11-07'), { previewPending: true }).length, 1);
    assert.deepEqual(toArticleCard(a).image, a.image);
  }
  const suppliedDog = records.find(a => a.slug === 'lost-dog-preparation');
  const suppliedDogText = fs.readFileSync(suppliedDog.approvalRecord.sourceFile, 'utf8');
  assert(suppliedDogText.includes('# ' + suppliedDog.title));
  assert.equal(require('node:crypto').createHash('sha256').update(suppliedDogText).digest('hex'), suppliedDog.approvalRecord.sha256);
  const dogRecovery = JSON.parse(fs.readFileSync('src/content/columns/revisions/20261225-seo-recovery/manifest.json', 'utf8')).articles.find(a => a.slug === suppliedDog.slug);
  assert.equal(dogRecovery.changes.reviewedAt.before, '2026-11-28', 'Retain the original editorial review date');
  assert.equal(dogRecovery.changes.reviewedAt.after, '2026-12-25', 'Approved recovery review date');
  assert.equal(suppliedDog.reviewedAt, dogRecovery.changes.reviewedAt.after);
  assert.equal(suppliedDog.contentRevision, dogRecovery.baseRevision + 1);
  assert.equal(suppliedDog.approvalRevision, suppliedDog.contentRevision);
  assert.equal(suppliedDog.approvalRecord.approvedOn, undefined, 'Only the receipt date is known');
  if (suppliedDog.publicationPending) assert.equal(suppliedDog.publishedTimestamp, undefined, 'The deployment timestamp is not known yet');
  assert.equal(suppliedDog.editionDate, '2026-11-07');
  const pendingDog = { ...suppliedDog, status: 'approved', publicationPending: true };
  assert(!selectPublishedArticles([pendingDog], Date.parse('2099-01-01')).some(a => a.id === suppliedDog.id), 'Awaiting deployment approval stays private even after the planned date');
  assert(selectPublishedArticles([pendingDog], Date.parse('2026-11-06'), { previewPending: true }).some(a => a.id === suppliedDog.id));
  assert(!selectPublishedArticles([{ ...pendingDog, status: 'draft' }], Date.parse('2026-11-06'), { previewPending: true }).length);
  assert.throws(() => selectPublishedArticles([{ ...pendingDog, approvalRevision: null }], Date.parse('2026-11-06'), { previewPending: true }), /approval/);
  const november6 = records.find(a => a.slug === 'elderly-monitoring-contact-system');
  assert.deepEqual(toArticleCard(november6).image, november6.image, 'Illustrations must reach cards regardless of manuscript format');
  assert.deepEqual(toArticleCard(suppliedDog).image, suppliedDog.image);
  const november7Published = selectPublishedArticles(records, Date.parse('2026-11-07T12:00:00+09:00'));
  assert.deepEqual(latestArticles(november7Published, { serviceHref: '/use-cases/pets/' }).map(a=>a.slug), ['lost-dog-preparation']);
  for (const slug of ['dementia-early-signs','senior-care-facility-types']) {
    const a=records.find(a=>a.slug===slug);
    assert.equal(a.relatedService,null, 'Keep supplied manuscript fields intact');
    assert.deepEqual(a.relatedLinks.map(l=>l.href), [], 'Medical and facility-choice articles should not acquire generic sales links');
  }
  assert.deepEqual(latestArticles(november7Published, { audience: 'municipal' }).map(a => a.slug), ['elderly-monitoring-contact-system']);
  assert.equal(relatedArticles(records[0], records)[0].id, records[1].id);
  // Test every planned release boundary using the real registry and existing release policy.
  // Evidence here is test-only and never changes the registry or production release state.
  const {selectReleased} = require(path.join(tmp, 'releasePolicy.js'));
  const {compareArticleDates} = require(path.join(tmp, 'types.js'));
  const jan = records.filter(a => a.publishedAt.startsWith('2027-01-'));
  assert.equal(jan.length, 31);
  const pretendEvidence = Object.fromEntries(records.filter(a => a.status === 'scheduled').map(a => [a.id, a.publishedTimestamp]));
  for (const scheduled of jan) {
    const at = Date.parse(scheduled.publishedAt+'T00:00:00+09:00');
    assert.equal(Date.parse(scheduled.publishedTimestamp), at, 'January releases retain the approved midnight schedule');
    for (const delta of [-1, 0, 1]) {
      const visible = selectReleased(records, at+delta, false, pretendEvidence).sort(compareArticleDates);
      const visibleIds = new Set(visible.map(a => a.id));
      assert.equal(visibleIds.has(scheduled.id), delta >= 0);
      assert.equal(visible.length, 61 + Number(scheduled.publishedAt.slice(-2)) - Number(delta < 0));
      for (const a of visible) {
        const related = relatedArticles(a, visible);
        const expected = visible.filter(r => r.id !== a.id && (a.relatedArticleIds.includes(r.id) || r.relatedArticleIds.includes(a.id)));
        assert.deepEqual(new Set(related.map(r=>r.id)), new Set(expected.map(r=>r.id)), 'All released authored links remain available: '+a.slug);
        assert.equal(related.length, new Set(related.map(r=>r.id)).size);
        for (const r of related) {
          assert(visibleIds.has(r.id), 'No unreleased links');
          assert(relatedArticles(r, visible).some(back=>back.id===a.id), 'Missing reciprocal link: '+a.slug+' -> '+r.slug);
        }
      }
    }
    const withoutRelease = {...pretendEvidence}; delete withoutRelease[scheduled.id];
    assert(!selectReleased(records, at+1, false, withoutRelease).some(a=>a.id===scheduled.id), 'Time alone cannot publish');
  }
  console.log('January: all 31 × 3 release boundaries, link reciprocity and release evidence checked.');
  const now = Date.parse('2026-11-05T12:00:00+09:00');
  assert(selectPublishedArticles(records, Date.parse('2026-11-06T12:00:00+09:00')).some(a => a.slug === 'elderly-monitoring-contact-system'));
  const clone = () => structuredClone(records[0]);
  assert.equal(CATEGORIES.length, 7); assert.equal(AUDIENCES.length, 3);
  assert.deepEqual(new Set(selectPublishedArticles(records, now).map(a => a.slug)), new Set(['elderly-monitoring', 'lost-item-preparation']));
  for (const status of ['draft', 'review', 'approved', 'needs_revision', 'archived']) {
    const a = { ...clone(), id: status, slug: status, status };
    assert.equal(selectPublishedArticles([a], now).length, 0, status);
  }
  const future = { ...clone(), publishedAt: '2099-01-01', publishedTimestamp: '2099-01-01T00:00:00+09:00' };
  assert.equal(selectPublishedArticles([future], now).length, 0);
  assert.throws(() => selectPublishedArticles([{ ...clone(), contentRevision: clone().contentRevision + 1 }], now), /approval/);
  const editorial = { ...clone(), id: 'new-article', slug: 'new-article', publicationOrigin: 'editorial', contentRevision: 1, approvalRevision: 1, primaryAudience: 'municipal', validationResults: [{ check: 'manual-review', passed: true }] };
  assert.equal(selectPublishedArticles([editorial], now).length, 1);
  assert.equal(selectPublishedArticles([editorial], now)[0].category, 'elderly-dementia', 'municipal selection is independent of category');
  assert.throws(() => selectPublishedArticles([{ ...editorial, approvalRevision: null }], now), /approval/);
  assert.throws(() => selectPublishedArticles([{ ...editorial, contentRevision: 2 }], now), /approval/);
  assert.throws(() => selectPublishedArticles([{ ...editorial, validationResults: [{ check: 'sources', passed: false }] }], now), /quality/);
  assert.throws(() => selectPublishedArticles([{ ...editorial, claims: [{ text: 'unverified', sourceIds: ['missing-source'], verified: false }] }], now), /claim sources/);
  assert(editorial.sources.length > 0, 'Quality fixture must have a real reference');
  assert.throws(() => selectPublishedArticles([{ ...editorial, claims: [{ text: 'unverified', sourceIds: [editorial.sources[0].id], verified: false }] }], now), /quality/);
  assert.throws(() => selectPublishedArticles([records[0], records[0]], now), /duplicate/);
  assert.throws(() => validateArticle({ ...clone(), category: 'bad' }), /category/);
  assert.throws(() => validateArticle({ ...clone(), slug: 'audience' }), /slug/);
  assert.throws(() => validateArticle({ ...clone(), publishedAt: '2026-02-30' }), /date/);
  const unsafe = clone(); unsafe.sections[0].blocks.push({ type: 'link', href: 'javascript:alert(1)', label: 'bad' });
  assert.throws(() => validateArticle(unsafe), /link/);
  const card = toArticleCard(records[0]);
  assert.deepEqual(Object.keys(card).sort(), ['id','slug','title','summary','category','primaryAudience','publishedAt','publishedTimestamp','editionDate','image'].sort());
  assert.equal(articlePublicationDate(records[0]), '2026-10-28');
  assert.equal(records[0].publishedAt, '2026-10-28');
  assert.equal(selectPublishedArticles(records, Date.parse('2026-11-06T12:00:00+09:00'))[1].slug, 'lost-item-preparation');
  assert.throws(() => validateArticle({ ...clone(), editionDate: '2026-02-30' }), /edition date/);
  assert.throws(() => validateArticle({ ...clone(), publishedTimestamp: '2026-11-01T00:00:00+09:00' }), /timestamp/);
  validateArticle({ ...clone(), status: 'draft', reviewedAt: null, approvalRevision: null });
  assert.throws(() => validateArticle({ ...clone(), approvalRecord: { ...clone().approvalRecord, approvedOn: '2026-02-30' } }), /approval record/);
  assert.throws(() => validateArticle({ ...clone(), approvalRecord: { ...clone().approvalRecord, sha256: 'invalid' } }), /approval record/);
  assert.equal(articleDisplayDate(card), '2026-11-01');
  assert.equal(articleDisplayDate(records[1]), '2026-11-02');
  const pendingLegacy = { ...clone(), publicationOrigin: 'existing', contentRevision: 1, approvalRevision: null };
  assert.throws(() => selectPublishedArticles([pendingLegacy], now), /approval/);
  const changedEditorialDates = records.map(a => ({ ...a, updatedAt: '2099-01-01' }));
  assert.deepEqual(latestArticles(changedEditorialDates).map(a=>a.id), latestArticles(records).map(a=>a.id), 'Updates must never reorder approved article dates');
  const scheduledTime = { ...clone(), publishedAt: '2026-11-05', publishedTimestamp: '2026-11-05T18:00:00+09:00' };
  assert.equal(selectPublishedArticles([scheduledTime], now).length, 0, 'Known future publication time must not leak');
  assert.equal(articlePublishedTime({ publishedAt: '2026-10-28' }), '2026-10-28', 'Do not invent midnight when no time is known');
  assert.equal(articleModifiedTime({ updatedAt: '2026-11-06' }), '2026-11-06');
  assert(comparePublicationDates({ slug:'early', publishedAt:'2026-11-06',publishedTimestamp:'2026-11-06T09:00:00+09:00' }, { slug:'late', publishedAt:'2026-11-06',publishedTimestamp:'2026-11-06T10:00:00+09:00' }) > 0);
  assert.throws(() => validateArticle({ ...clone(), relatedLinks: [{ href: 'javascript:alert(1)', label: 'bad' }] }), /related links/);
  assert(!('sections' in card) && !('approvalRevision' in card));
  require('node:child_process').execFileSync('python3', ['scripts/column_revision_support.py'], {stdio:'inherit'});
  console.log('Column publication guards: all assertions passed (statuses, future date, revision approval, checks, independent audience/category, duplicates, safe content, client projection).');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }

// Keep HOME selection and footer guidance guards in the existing CI test command.
require("./test-column-journey.cjs");
