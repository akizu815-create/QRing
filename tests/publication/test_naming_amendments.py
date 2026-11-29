import copy
import json
import sys
import subprocess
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
        # Later main commits changed Nov29 to 00:00; this naming-only PR
        # must preserve the entire current records, rather than undo that change.
        baseline=json.loads(subprocess.check_output([
            'git','show','3dd2bc6c0039be91aa4c441963aa727ff961101e:src/content/columns/published.json'
        ],cwd=ROOT,text=True))
        for slug in ('why-we-misplace-things','number-private-calls'):
            self.assertNotIn(slug,AMENDMENTS)
            actual=next(a for a in self.records if a['slug']==slug)
            expected=next(a for a in baseline if a['slug']==slug)
            self.assertEqual(actual,expected)
            self.assertEqual(actual['contentRevision'],2)
    def test_private_brand_removed_from_all_public_fields_of_three(self):
        for a in self.records:
            if a['slug'] not in AMENDMENTS:continue
            fields={k:a.get(k) for k in ('title','seoTitle','metaDescription','summary','tags','sections','sources','image','relatedLinks')}
            text=json.dumps(fields,ensure_ascii=False)
            for word in ('iPhone','Android','Apple','Google','LINE','support.apple.com','help.line.me'):
                self.assertNotIn(word,text)
