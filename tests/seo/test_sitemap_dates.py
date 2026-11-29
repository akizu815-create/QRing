import importlib.util
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location('seo_audit', ROOT/'scripts/seo-audit.py')
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)

class SitemapDateChecks(unittest.TestCase):
    def page(self, **dates):
        return {'column/example': {'structuredData': [{'@graph': [{'@type': 'Article', **dates}]}]}}
    def test_real_update_takes_precedence_over_publication(self):
        page = self.page(datePublished='2026-11-01T08:00:00+09:00', dateModified='2026-11-28')
        self.assertEqual(audit.validate_sitemap_lastmods(page, {audit.BASE+'/column/example/': '2026-11-28'}), [])
    def test_exact_publication_timestamp_when_no_update(self):
        date = '2026-12-01T08:00:00+09:00'
        self.assertEqual(audit.validate_sitemap_lastmods(self.page(datePublished=date), {audit.BASE+'/column/example/': date}), [])
    def test_build_date_and_missing_lastmod_are_rejected(self):
        for value in ('2026-11-29T13:00:00Z', None):
            self.assertTrue(audit.validate_sitemap_lastmods(self.page(datePublished='2026-11-01'), {audit.BASE+'/column/example/': value}))
    def test_static_page_does_not_receive_a_build_lastmod(self):
        page = {'service': {'structuredData': [{'@type': 'WebPage'}]}}
        self.assertEqual(audit.validate_sitemap_lastmods(page, {audit.BASE+'/service/': None}), [])
        self.assertTrue(audit.validate_sitemap_lastmods(page, {audit.BASE+'/service/': '2026-11-29'}))

if __name__ == '__main__': unittest.main()
