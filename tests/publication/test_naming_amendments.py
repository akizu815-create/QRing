import copy
import json
import sys
import hashlib
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'scripts'))
from column_revision_support import RESTORATIONS, verify_revision
from column_naming_revision_support import AMENDMENTS

# Approved brand exceptions (representative decision, 2026-12-02; see
# docs/column-editorial-policy/README.md): an official primary source of a
# private company may be cited, and product/company names may appear, only
# where needed to support a product/device specification, an operation
# procedure, or a technical mechanism. Purchase inducement, referral to
# other services, and competitor introduction remain prohibited. The
# exception below is limited to the exact sentence and the exact source
# entries approved for smartphone-emergency-sos on 2026-12-02 (the
# emergency-contact registration procedure and its Apple/Google official
# support pages). They are removed verbatim before the blanket check, so
# anything else still fails the check: another article, another field, a
# reworded sentence, a different source label or URL, or any other brand
# term (including LINE and help.line.me, which have no exception).
APPROVED_BRAND_SENTENCE='iPhoneでは『ヘルスケア』アプリのメディカルIDから、Androidでは対応機種の緊急情報に関する設定から、緊急連絡先を登録できます。'
APPROVED_BRAND_SOURCES={
    'apple-medical-id':('Apple｜iPhoneのヘルスケアアプリでメディカルIDを設定する','https://support.apple.com/ja-jp/105072'),
    'google-android-emergency':('Google｜Androidスマートフォンを使用して緊急時に助けを求める','https://support.google.com/android/answer/9319337?hl=ja'),
}
def _strip_approved_brand_exceptions(slug,fields):
    if slug!='smartphone-emergency-sos':return fields
    fields=copy.deepcopy(fields)
    def scrub(value):
        if isinstance(value,str):return value.replace(APPROVED_BRAND_SENTENCE,'')
        if isinstance(value,list):return [scrub(v) for v in value]
        if isinstance(value,dict):return {k:scrub(v) for k,v in value.items()}
        return value
    fields=scrub(fields)
    kept=[]
    for source in fields.get('sources') or []:
        approved=APPROVED_BRAND_SOURCES.get(source.get('id'))
        if approved and (source.get('label'),source.get('href'))==approved:continue
        kept.append(source)
    fields['sources']=kept
    return fields

class NamingAmendmentTests(unittest.TestCase):
    def setUp(self):
        self.records=json.loads((ROOT/'src/content/columns/published.json').read_text())
    def test_only_three_articles_have_second_amendments(self):
        self.assertEqual(set(AMENDMENTS),{'photo-location-privacy','smartphone-emergency-sos','phone-number-personal-information'})
        for a in self.records:
            if a['slug'] in AMENDMENTS:verify_revision(a)
    def test_protected_date_image_and_unrecorded_copy_changes_are_rejected(self):
        original=next(a for a in self.records if a['slug']=='smartphone-emergency-sos')
        for field,value in [('publishedAt','2026-11-22'),('publicationPending',True),('image',None),('summary','未記録の変更')]:
            a=copy.deepcopy(original);a[field]=value
            with self.subTest(field=field),self.assertRaises(AssertionError):verify_revision(a)
    def test_scheduled_november_29_30_are_not_part_of_naming_amendments(self):
        # Fingerprints cover the entire records from main 3dd2bc6, including
        # Nov29's later 00:00 change and number-private-calls after its
        # Nov30 00:00 change. Do not depend on Git history: production
        # Actions uses a shallow checkout, unlike the PR check workflow.
        expected = {'why-we-misplace-things': 'c7cc1deffbe0031a98b96973e6dd666ff3b4966920a824a78e3813101e61eb6c', 'number-private-calls': '87db2a27fcd332cbfe7046373ad8af3d1001882d796cd09b08b4a50894d01c64'}
        for slug, fingerprint in expected.items():
            self.assertNotIn(slug,AMENDMENTS)
            actual=next(a for a in self.records if a['slug']==slug)
            canonical=json.dumps(actual,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()
            self.assertEqual(hashlib.sha256(canonical).hexdigest(),fingerprint)
            self.assertEqual(actual['contentRevision'],2)
    def test_private_brand_removed_from_all_public_fields_of_three(self):
        for a in self.records:
            if a['slug'] not in AMENDMENTS:continue
            restoration = RESTORATIONS.get(a['slug'])
            if restoration and a['contentRevision'] == restoration['baseRevision'] + 1:
                # Match the exact approved restoration before auditing the historical naming amendment.
                verify_revision(a)
                a = {**a, **{key: change['before'] for key, change in restoration['changes'].items()}}
            fields={k:a.get(k) for k in ('title','seoTitle','metaDescription','summary','tags','sections','sources','image','relatedLinks')}
            fields=_strip_approved_brand_exceptions(a['slug'],fields)
            text=json.dumps(fields,ensure_ascii=False)
            for word in ('iPhone','Android','Apple','Google','LINE','support.apple.com','help.line.me'):
                self.assertNotIn(word,text)
