"""A third, narrowly scoped amendment layer for the 2026-12-02 improvement revision.

The November receipts and the naming amendments remain immutable. These records
validate the representative-approved Q1/Q3 column improvements produced by the
SEO auto-improvement verification. They do not authenticate human approval or
change release eligibility; main still requires representative approval.
"""
import copy
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATH = ROOT / 'src/content/columns/revisions/20261202/manifest.json'
AMENDMENTS = {r['slug']: r for r in json.loads(PATH.read_text())['articles']}
ALLOWED = {'sections', 'sources', 'contentRevision', 'approvalRevision',
           'approvalRecord', 'updatedAt', 'reviewedAt'}
DATE = '2026-12-02'


def improvement_expected(slug, expected, *, full=False, amendments=AMENDMENTS):
    result = copy.deepcopy(expected)
    amendment = amendments.get(slug)
    if amendment:
        for key, change in amendment['changes'].items():
            if key in expected or full:
                assert expected.get(key) == change['before'], f'{slug}: prior reviewed {key} changed'
                result[key] = copy.deepcopy(change['after'])
    return result


def verify_improvement(article, verify_prior, manuscript_text, *, amendments=AMENDMENTS,
                       allowed=ALLOWED, date=DATE, manuscript_suffix='improvement-reviewed'):
    r = amendments[article['slug']]
    assert set(r['changes']).issubset(allowed), 'Improvement amendment must not change image/date/schedule/identity'
    assert article['contentRevision'] == r['baseRevision'] + 1
    prior = copy.deepcopy(article)
    for key, change in r['changes'].items():
        assert article.get(key) == change['after'], f'{article["slug"]}: unrecorded improvement change: {key}'
        prior[key] = copy.deepcopy(change['before'])
    digest = hashlib.sha256(json.dumps(prior, ensure_ascii=False, sort_keys=True).encode()).hexdigest()
    assert digest == r['baseRecordSha256'], 'Improvement amendment changed an unrecorded/protected field'
    # Verify the unchanged preceding manuscript and all earlier safeguards.
    assert hashlib.sha256((ROOT / r['baseSourceFile']).read_bytes()).hexdigest() == r['baseSha256']
    verify_prior(prior)
    receipt = article['approvalRecord']
    assert receipt['sourceFile'] == 'src/content/columns/approved/' + article['slug'] + '-' + manuscript_suffix + '.md'
    path = ROOT / receipt['sourceFile']
    assert path.read_text() == manuscript_text(article)
    assert hashlib.sha256(path.read_bytes()).hexdigest() == receipt['sha256']
    assert article['approvalRevision'] == article['contentRevision']
    assert article['updatedAt'] == date and article['reviewedAt'] == date
