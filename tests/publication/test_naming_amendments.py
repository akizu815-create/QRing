import copy
import json
import sys
import hashlib
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'scripts'))
from column_revision_support import verify_revision
from column_naming_revision_support import AMENDMENTS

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
            fields={k:a.get(k) for k in ('title','seoTitle','metaDescription','summary','tags','sections','sources','image','relatedLinks')}
            text=json.dumps(fields,ensure_ascii=False)
            for word in ('iPhone','Android','Apple','Google','LINE','support.apple.com','help.line.me'):
                self.assertNotIn(word,text)
