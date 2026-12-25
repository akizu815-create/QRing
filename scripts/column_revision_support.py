"""Explicit, reviewable amendments to immutable supplied manuscripts.

Historical registration checks still compute their originals independently. The
amendment must match that original before it can supply a revised expectation.
No publish status or eligibility logic is changed here.
"""
from column_naming_revision_support import AMENDMENTS, amended_expected, verify_amendment
from column_improvement_revision_support import AMENDMENTS as IMPROVEMENT_AMENDMENTS, improvement_expected, verify_improvement
import copy
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REVISION_DIR = ROOT / 'src/content/columns/revisions/20261128'
MANIFEST = json.loads((REVISION_DIR / 'manifest.json').read_text())
REVISIONS = {r['slug']: r for r in MANIFEST['articles']}
RESTORATIONS = {
    record['slug']: record
    for directory in ('20261212-sos', '20261212-photo-location')
    for record in [json.loads((REVISION_DIR.parent / directory / 'release.json').read_text())]
}
COLUMN_SEO_REVISIONS = {
    record['slug']: record for record in json.loads(
        (REVISION_DIR.parent / '20261212-column-seo/manifest.json').read_text()
    )['articles']
}

ELDERLY_LINK_REVISIONS = {
    record['slug']: record for record in json.loads(
        (REVISION_DIR.parent / '20261218-elderly-links/manifest.json').read_text()
    )['articles']
}


WALLET_INTENT_REVISIONS = {
    record['slug']: record for record in json.loads(
        (REVISION_DIR.parent / '20261225-wallet-intent/manifest.json').read_text()
    )['articles']
}


IMAGE_CROP_REVISIONS = {
    record['slug']: record for record in json.loads(
        (REVISION_DIR.parent / '20261225-column-image-crop/manifest.json').read_text()
    )['articles']
}


SEO_RECOVERY_REVISIONS = {
    record['slug']: record for record in json.loads(
        (REVISION_DIR.parent / '20261225-seo-recovery/manifest.json').read_text()
    )['articles']
}


EIGHT_COLUMN_RECOVERY_REVISIONS = {
    record['slug']: record for record in json.loads(
        (REVISION_DIR.parent / '20261225-eight-column-recovery/manifest.json').read_text()
    )['articles']
}


def reviewed_expected(slug, expected, *, full=False):
    result = copy.deepcopy(expected)
    revision = REVISIONS.get(slug)
    if not revision:
        return result
    for key, change in revision['changes'].items():
        if key in expected or full:
            assert expected.get(key) == change['before'], f'{slug}: historical {key} changed before amendment'
            result[key] = copy.deepcopy(change['after'])
    result = improvement_expected(slug, amended_expected(slug, result, full), full=full)
    result = improvement_expected(slug, result, full=full, amendments=RESTORATIONS)
    result = improvement_expected(slug, result, full=full, amendments=COLUMN_SEO_REVISIONS)
    result = improvement_expected(slug, result, full=full, amendments=ELDERLY_LINK_REVISIONS)
    result = improvement_expected(slug, result, full=full, amendments=WALLET_INTENT_REVISIONS)
    result = improvement_expected(slug, result, full=full, amendments=IMAGE_CROP_REVISIONS)
    result = improvement_expected(slug, result, full=full, amendments=SEO_RECOVERY_REVISIONS)
    return improvement_expected(slug, result, full=full, amendments=EIGHT_COLUMN_RECOVERY_REVISIONS)


def manuscript_text(a):
    parts = ['# ' + a['title'], a['summary'], *a.get('introduction', [])]
    for section in a['sections']:
        parts.append('## ' + section['title'])
        for b in section['blocks']:
            if b['type'] == 'paragraph': parts.append(b['text'])
            elif b['type'] == 'heading': parts.append('### ' + b['text'])
            elif b['type'] == 'list': parts.append('\n'.join('- ' + item for item in b['items']))
            elif b['type'] == 'link': parts.append(b.get('prefix', '') + '[' + b['label'] + '](' + b['href'] + ')' + b.get('suffix', ''))
            elif b['type'] == 'table':
                rows = [b['headers'], ['---'] * len(b['headers']), *b['rows']]
                parts.append('\n'.join('| ' + ' | '.join(row) + ' |' for row in rows))
            else: raise AssertionError('Unrecognized manuscript block')
    if a.get('relatedService'):
        link = a['relatedService']
        parts.extend(['## 関連サービス', '[' + link['label'] + '](' + link['href'] + ')'])
    if a.get('manuscriptReferences'):
        parts.extend(['## 参考資料', *('[' + s['label'] + '](' + s['href'] + ')' for s in a['sources'])])
    return '\n\n'.join(parts) + '\n'


def verify_revision(a):
    eight_recovery = EIGHT_COLUMN_RECOVERY_REVISIONS.get(a['slug'])
    if eight_recovery and a['contentRevision'] == eight_recovery['baseRevision'] + 1:
        return verify_improvement(
            a, verify_revision, manuscript_text, amendments=EIGHT_COLUMN_RECOVERY_REVISIONS,
            allowed={'title', 'seoTitle', 'summary', 'metaDescription', 'sections', 'sources',
                     'contentRevision', 'approvalRevision', 'approvalRecord', 'updatedAt', 'reviewedAt'},
            date='2026-12-25', manuscript_suffix='seo-recovery-20261225-reviewed',
        )
    recovery = SEO_RECOVERY_REVISIONS.get(a['slug'])
    if recovery and a['contentRevision'] == recovery['baseRevision'] + 1:
        return verify_improvement(
            a, verify_revision, manuscript_text, amendments=SEO_RECOVERY_REVISIONS,
            allowed={'seoTitle', 'introduction', 'sections', 'sources', 'relatedLinks',
                     'contentRevision', 'approvalRevision', 'approvalRecord', 'updatedAt', 'reviewedAt'},
            date='2026-12-25', manuscript_suffix='recovery-reviewed',
        )
    image_revision = IMAGE_CROP_REVISIONS.get(a['slug'])
    if image_revision and a['contentRevision'] == image_revision['baseRevision'] + 1:
        for field in ('before', 'after'):
            image = image_revision['changes']['image'][field]
            assert hashlib.sha256((ROOT / ('public' + image['src'])).read_bytes()).hexdigest() == image_revision['imageSha256'][field]
        return verify_improvement(
            a, verify_revision, manuscript_text, amendments=IMAGE_CROP_REVISIONS,
            allowed={'image', 'contentRevision', 'approvalRevision', 'approvalRecord', 'updatedAt', 'reviewedAt'},
            date='2026-12-25', manuscript_suffix='reviewed',
        )
    wallet_revision = WALLET_INTENT_REVISIONS.get(a['slug'])
    if wallet_revision and a['contentRevision'] == wallet_revision['baseRevision'] + 1:
        return verify_improvement(
            a, verify_revision, manuscript_text, amendments=WALLET_INTENT_REVISIONS,
            date='2026-12-25', manuscript_suffix='intent-reviewed',
        )
    link_revision = ELDERLY_LINK_REVISIONS.get(a['slug'])
    if link_revision and a['contentRevision'] == link_revision['baseRevision'] + 1:
        return verify_improvement(
            a, verify_prior_link_revision, manuscript_text, amendments=ELDERLY_LINK_REVISIONS,
            allowed={'sections', 'relatedLinks', 'contentRevision', 'approvalRevision',
                     'approvalRecord', 'updatedAt', 'reviewedAt'},
            date='2026-12-18', manuscript_suffix='links-reviewed',
        )
    seo_revision = COLUMN_SEO_REVISIONS.get(a['slug'])
    if seo_revision and a['contentRevision'] == seo_revision['baseRevision'] + 1:
        return verify_improvement(
            a, verify_revision, manuscript_text, amendments=COLUMN_SEO_REVISIONS,
            allowed={'seoTitle', 'introduction', 'sections', 'sources', 'claims',
                     'contentRevision', 'approvalRevision', 'approvalRecord', 'updatedAt', 'reviewedAt'},
            date='2026-12-12', manuscript_suffix='seo-reviewed',
        )
    restoration = RESTORATIONS.get(a['slug'])
    if restoration and a['contentRevision'] == restoration['baseRevision'] + 1:
        allowed = {'sections', 'sources', 'claims', 'contentRevision', 'approvalRevision',
                   'approvalRecord', 'updatedAt', 'reviewedAt'}
        if a['slug'] == 'smartphone-emergency-sos':
            allowed.update({'seoTitle', 'metaDescription', 'tags'})
        return verify_improvement(
            a, verify_revision, manuscript_text, amendments=RESTORATIONS, allowed=allowed,
            date='2026-12-12', manuscript_suffix='restoration-reviewed',
        )
    improvement = IMPROVEMENT_AMENDMENTS.get(a['slug'])
    if improvement and a['contentRevision'] == improvement['baseRevision'] + 1:
        return verify_improvement(a, verify_revision, manuscript_text)
    amendment = AMENDMENTS.get(a['slug'])
    if amendment and a['contentRevision'] == amendment['baseRevision'] + 1:
        return verify_amendment(a, verify_revision, manuscript_text)
    r = REVISIONS[a['slug']]
    assert hashlib.sha256((ROOT / r['baseSourceFile']).read_bytes()).hexdigest() == r['baseSha256'], a['slug'] + ': historical receipt changed'
    for key, value in r['protected'].items():
        assert a.get(key) == value, f'{a["slug"]}: protected {key} changed'
    assert a['contentRevision'] == r['baseRevision'] + 1
    for key, change in r['changes'].items():
        assert a.get(key) == change['after'], f'{a["slug"]}: unrecorded revision of {key}'
    path = ROOT / a['approvalRecord']['sourceFile']
    assert path == ROOT / ('src/content/columns/approved/' + a['slug'] + '-reviewed.md')
    assert path.read_text() == manuscript_text(a), a['slug'] + ': manuscript text differs from structured content'
    assert hashlib.sha256(path.read_bytes()).hexdigest() == a['approvalRecord']['sha256']
    if a['status'] == 'draft':
        assert a['publicationPending'] is True and a['approvalRevision'] is None
        assert a['updatedAt'] is None
    else:
        assert a['status'] == 'published' and a['approvalRevision'] == a['contentRevision']
        assert a['updatedAt'] == '2026-11-28'
    assert a['reviewedAt'] == '2026-11-28'


def verify_prior_link_revision(article):
    if article['slug'] in REVISIONS:
        verify_revision(article)
        return
    receipt = article['approvalRecord']
    assert article['approvalRevision'] == article['contentRevision']
    assert hashlib.sha256((ROOT / receipt['sourceFile']).read_bytes()).hexdigest() == receipt['sha256']


def verify_archived_transition(active, draft):
    """A historical held snapshot must not permanently forbid an approved release.

    This validates fields/receipts, not human authorization; the release still
    requires the repository's review/merge approval. Never mutate either record.
    """
    assert active['id'] == draft['id'] and active['slug'] == draft['slug']
    assert active['contentRevision'] >= draft['contentRevision']
    if active['contentRevision'] == draft['contentRevision']:
        for key in ['title', 'summary', 'introduction', 'sections', 'seoTitle',
                    'metaDescription', 'image', 'publishedAt', 'publishedTimestamp']:
            assert active.get(key) == draft.get(key), f'{active["slug"]}: revise before changing {key}'
    if active['status'] in ['published', 'scheduled']:
        assert active['approvalRevision'] == active['contentRevision']
        assert active.get('publicationPending') is False
        receipt = active['approvalRecord']
        assert hashlib.sha256((ROOT / receipt['sourceFile']).read_bytes()).hexdigest() == receipt['sha256']


def main():
    public = json.loads((ROOT / 'src/content/columns/published.json').read_text())
    drafts = json.loads((REVISION_DIR / 'unpublished-drafts.json').read_text())
    assert len(drafts) == 2
    reviewed_public = [a for a in public if a['slug'] in REVISIONS and REVISIONS[a['slug']]['protected']['status'] == 'published']
    assert len(reviewed_public) == 28
    for draft in drafts:
        active = next((a for a in public if a['id'] == draft['id']), None)
        if active is not None: verify_archived_transition(active, draft)
    assert {a['slug'] for a in reviewed_public + drafts} == set(REVISIONS)
    for a in reviewed_public + drafts: verify_revision(a)
    for a in public:
        if a['slug'] in ELDERLY_LINK_REVISIONS and a['slug'] not in REVISIONS:
            verify_revision(a)
    print('November revision receipts, exact manuscript text, protected history/images and archived draft transitions: passed (30 reviewed records).')


if __name__ == '__main__': main()
