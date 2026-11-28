"""Read-only review checks; never register, approve, build, deploy or rewrite articles."""
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
packet = json.loads((HERE / 'draft-packet.json').read_text())
manifest = json.loads((HERE / 'manifest.json').read_text())
ledger = json.loads((HERE / 'claims-ledger.json').read_text())
images = json.loads((HERE / 'illustrations.json').read_text())
registry = json.loads((ROOT / 'src/content/columns/published.json').read_text())
existing = {a['id']: a for a in registry}
assert len(packet) == 31 and len(manifest) == len(images) == 31
assert [m['day'] for m in manifest] == list(range(1, 32))
assert len({m['plannedPublishedTimestamp'] for m in manifest}) == 31
assert all(m['status'] == 'draft' for m in manifest)
assert all(m['manuscript'] and m['slug'] and m['seoTitle'] for m in manifest)
assert len({a['id'] for a in packet}) == len({a['slug'] for a in packet}) == 31
assert not ({a['slug'] for a in packet} & {a['slug'] for a in registry})
assert not any((ROOT/'public'/i['plannedPath'].lstrip('/')).is_file() for i in images)
lengths = []
for a, m in zip(packet, manifest):
    assert a['id'] == m['articleId']
    assert a['status'] == 'draft' and a['publicationPending'] is True
    assert a['approvalRevision'] is None and 'approvalRecord' not in a and 'image' not in a
    assert a['publishedTimestamp'] == m['plannedPublishedTimestamp'] == a['publishedAt'] + 'T08:00:00+09:00'
    assert datetime.fromisoformat(a['publishedTimestamp']).utcoffset().total_seconds() == 9*3600
    assert a['updatedAt'] is None
    assert any(c['passed'] is False for c in a['validationResults'])
    assert all(i in existing for i in a['relatedArticleIds'])
    assert m['internalLinks'] == ['/column/'+existing[i]['slug']+'/' for i in a['relatedArticleIds']]
    assert a['seoTitle'] == m['ogTitle']
    assert a['title'] == m['plannedTitle']
    assert a['metaDescription'] == m['ogDescription'] and m['ogImage'] is None
    assert hashlib.sha256(json.dumps(a, ensure_ascii=False, sort_keys=True).encode()).hexdigest() == m['reviewPacketSha256']
    md = (HERE/m['manuscript']).read_text()
    assert md.startswith('# '+a['title']+'\n')
    texts = a['introduction'] + [b['text'] for s in a['sections'] for b in s['blocks'] if b['type'] == 'paragraph']
    assert all(t in md for t in texts), a['slug']
    for section in a['sections']:
        for block in section['blocks']:
            if block['type'] == 'list': assert all(t in md for t in block['items'])
            if block['type'] == 'table': assert all(t in md for row in block['rows'] for t in row)
    assert len(a['seoTitle']) <= 65 and len(a['metaDescription']) <= 180
    assert m['canonicalCandidate'] == 'https://www.qring.jp/column/' + a['slug'] + '/'
    lengths.append(sum(map(len, texts)))
    public_text = json.dumps({k:a[k] for k in ('title','seoTitle','metaDescription','summary','introduction','sections','sources')}, ensure_ascii=False)
    for word in ('GMO','お名前.com','さくらインターネット','MIMARU','中間番号'):
        assert word.casefold() not in public_text.casefold(), (a['slug'],word)
    for s in a['sources']:
        assert s['href'].startswith('https://')
        assert any(l['articleId'] == a['id'] and l['sourceId'] == s['id'] for l in ledger)
    # Existing validator validates every draft, not just a filtered array.
    check = subprocess.run(['node','scripts/editorial/validate.cjs'], input=json.dumps(a), text=True, cwd=ROOT, capture_output=True)
    assert check.returncode == 0, (a['slug'],check.stderr)
# Even far after December, drafts must never become public without approval.
code = "const p=require('./docs/columns-december-2026/draft-packet.json');const r=require('./src/lib/columns/releasePolicy.js');if(r.selectReleased(p,Date.parse('2027-01-01T00:00:00Z')).length)process.exit(1);"
subprocess.run(['node','-e',code],cwd=ROOT,check=True)
print(json.dumps(dict(result='review-contract-pass',plannedSlots=31,actualDrafts=31,missingApprovedOriginals=[],providedImages=0,approvedRevisions=0,confirmedReservations=0,sourceLedgerRows=len(ledger),bodyCharacterRange=[min(lengths),max(lengths)],releaseSelectionAfterDecember=0,publicationReady=False,checks='schema, identities, dates, references, manuscript parity, receipt hashes, no-images/no-approval, release exclusion'),ensure_ascii=False,indent=2))
