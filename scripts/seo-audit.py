"""Audit Next.js static exports using Python's standard library (no network calls)."""
import argparse
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urljoin, unquote
from xml.etree import ElementTree as ET

ROUTES = ['', 'about', 'service', 'price', 'news', 'faq', 'municipalities', 'collaboration', 'terms', 'privacy', 'law', 'use-cases/elderly', 'use-cases/pets', 'use-cases/belongings', 'column', 'column/elderly-monitoring', 'column/lost-item-preparation']
BASE = 'https://www.qring.jp'
CONTACT_URL = 'https://axb.qring.jp/contact'

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.titles, self.descriptions, self.canonicals, self.robots = [], [], [], []
        self.headings, self.images, self.links, self.ids, self.schemas = [], [], [], set(), []
        self.main_text = []
        self.in_head = False
        self.refreshes, self.forms = [], []
        self.in_main = self.in_title = False
        self.heading = None
        self.script = None
        self.script_text = ''
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'): self.ids.add(a['id'])
        if tag == 'head': self.in_head = True
        if tag == 'form': self.forms.append(a)
        if tag == 'main': self.in_main = True
        if tag == 'title': self.in_title = True; self.titles.append('')
        if tag == 'meta':
            name = a.get('name', '').lower()
            if a.get('http-equiv', '').lower() == 'refresh':
                self.refreshes.append({'content': a.get('content'), 'inHead': self.in_head})
            if name == 'description': self.descriptions.append(a.get('content', ''))
            if name == 'robots': self.robots.append(a.get('content', ''))
        if tag == 'link' and a.get('rel') == 'canonical': self.canonicals.append(a.get('href'))
        if tag == 'a': self.links.append(a.get('href', ''))
        if tag == 'img': self.images.append({'src': a.get('src'), 'alt': a.get('alt')})
        if tag == 'script': self.script = a.get('type', 'other'); self.script_text = ''
        if self.in_main and re.fullmatch('h[1-6]', tag):
            self.heading = {'level': int(tag[1]), 'text': ''}; self.headings.append(self.heading)
    def handle_endtag(self, tag):
        if tag == 'head': self.in_head = False
        if tag == 'main': self.in_main = False
        if tag == 'title': self.in_title = False
        if self.heading and tag == 'h' + str(self.heading['level']): self.heading = None
        if tag == 'script':
            if self.script == 'application/ld+json': self.schemas.append(json.loads(self.script_text))
            self.script = None
    def handle_data(self, text):
        if self.script is not None: self.script_text += text; return
        if self.in_title: self.titles[-1] += text
        if self.in_main: self.main_text.append(text)
        if self.heading is not None: self.heading['text'] += text


def audit(root):
    pages = {}
    for route in ROUTES + ['contact', 'shop']:
        file = root / route / 'index.html'
        p = Page(file.read_text())
        pages[route] = {'title': p.titles, 'description': p.descriptions, 'canonical': p.canonicals,
            'robots': p.robots, 'refreshes': p.refreshes, 'forms': p.forms, 'headings': p.headings, 'images': p.images,
            'structuredData': p.schemas, 'initialMainText': ' '.join(p.main_text), 'htmlBytes': file.stat().st_size}
    broken = []
    cache = {}
    for route in ROUTES + ['contact']:
        p = Page((root / route / 'index.html').read_text())
        for href in set(p.links):
            u = urlsplit(href)
            if not href or (u.netloc and u.netloc != urlsplit(BASE).netloc) or (u.scheme and u.scheme not in ('http', 'https')): continue
            target = unquote(u.path) if u.path else '/' + route + ('/' if route else '')
            target = target.lstrip('/')
            file = root / target
            if not file.suffix: file /= 'index.html'
            if not file.is_file(): broken.append({'page': route or '/', 'href': href, 'reason': 'missing file'}); continue
            if u.fragment:
                if file not in cache: cache[file] = Page(file.read_text())
                if unquote(u.fragment) not in cache[file].ids: broken.append({'page': route or '/', 'href': href, 'reason': 'missing anchor'})
    sitemap = ET.parse(root / 'sitemap.xml')
    urls = [n.text for n in sitemap.findall('.//{*}loc')]
    public = set(urls)
    reached, queue = {BASE + '/'}, [BASE + '/']
    while queue:
        current = queue.pop()
        file = root / urlsplit(current).path.lstrip('/') / 'index.html'
        if not file.is_file(): continue
        for href in Page(file.read_text()).links:
            target = urlsplit(urljoin(current, href))
            url = target.scheme + '://' + target.netloc + target.path
            if url in public and url not in reached:
                reached.add(url); queue.append(url)
    result = {'pages': pages, 'brokenInternalLinks': broken, 'sitemap': urls,
        'orphanPublicRoutes': sorted(public - reached),
        'sitemapHasLastModified': bool(sitemap.findall('.//{*}lastmod')),
        'sitemapLastModified': {entry.findtext('{*}loc'): entry.findtext('{*}lastmod') for entry in sitemap.findall('.//{*}url')},
        'robotsTxt': (root / 'robots.txt').read_text() if (root / 'robots.txt').exists() else None,
        'has404': (root / '404.html').exists()}
    return result

def validate_sitemap_lastmods(pages, lastmods):
    errors = []
    for route, page in pages.items():
        url = BASE + '/' + route + ('/' if route else '')
        if url not in lastmods:
            continue
        nodes = [node for schema in page['structuredData'] for node in schema.get('@graph', [schema])]
        articles = [node for node in nodes if node.get('@type') == 'Article']
        if lastmods[url] is not None and not articles:
            articles = [node for node in nodes if node.get('@type') == 'NewsArticle']
        expected = (articles[0].get('dateModified') or articles[0].get('datePublished')) if len(articles) == 1 else None
        if lastmods[url] != expected:
            errors.append(route + ': lastmod must match recorded Article publication/update date, not build/review time')
    return errors

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--out', default='out'); ap.add_argument('--json', required=True); ap.add_argument('--check', action='store_true'); args = ap.parse_args()
    root = Path(args.out)
    for section in ('news', 'column'):
        for file in sorted((root / section).rglob('index.html')):
            route = file.parent.relative_to(root).as_posix()
            if route in ROUTES:
                continue
            page = Page(file.read_text())
            if page.canonicals == [BASE + '/' + route + '/'] and not any('noindex' in value.lower() for value in page.robots):
                ROUTES.append(route)
    result = audit(Path(args.out)); Path(args.json).write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    errors = []
    if args.check:
        expected = [BASE + '/' + r + ('/' if r else '') for r in ROUTES]
        if set(result['sitemap']) != set(expected): errors.append('sitemap routes differ from public canonical routes')
        errors.extend(validate_sitemap_lastmods(result['pages'], result['sitemapLastModified']))
        if not result['robotsTxt'] or BASE + '/sitemap.xml' not in result['robotsTxt']: errors.append('robots.txt/sitemap declaration missing')
        if result['brokenInternalLinks']: errors.append('broken internal links')
        if result['orphanPublicRoutes']: errors.append('public canonical pages unreachable from HOME')
        all_ids = []
        for route, canonical in zip(ROUTES, expected):
            p = result['pages'][route]
            if len(p['title']) != 1 or len(p['description']) != 1: errors.append(route + ': metadata count')
            if p['canonical'] != [canonical]: errors.append(route + ': canonical')
            if sum(h['level'] == 1 for h in p['headings']) != 1: errors.append(route + ': H1 count')
            if any('noindex' in x for x in p['robots']): errors.append(route + ': public page noindex')
            if any(img['alt'] is None for img in p['images']): errors.append(route + ': missing alt')
            nodes = [n for s in p['structuredData'] for n in s.get('@graph', [s])]
            ids = [n.get('@id') for n in nodes if n.get('@id')]
            if len(ids) != len(set(ids)): errors.append(route + ': duplicate schema ids')
            if sum(n.get('@type') == 'WebPage' for n in nodes) != 1: errors.append(route + ': WebPage schema')
            if route and sum(n.get('@type') == 'BreadcrumbList' for n in nodes) != 1: errors.append(route + ': BreadcrumbList schema')
            for node in nodes:
                if node.get('@type') == 'BreadcrumbList':
                    crumbs = node.get('itemListElement', [])
                    if len(crumbs) < 2 or [c.get('position') for c in crumbs] != list(range(1, len(crumbs) + 1)): errors.append(route + ': breadcrumb positions')
                    if not crumbs or crumbs[-1].get('item') != canonical: errors.append(route + ': breadcrumb canonical')
                    if any(not c.get('name') or not (c.get('item') or '').startswith(BASE + '/') for c in crumbs): errors.append(route + ': breadcrumb content')
                if node.get('@type') == 'Service' and (route != 'service' or node.get('description') not in p['initialMainText']): errors.append(route + ': Service must match visible content')
            if not p['initialMainText'].strip(): errors.append(route + ': empty main HTML')
            previous_level = 0
            for h in p['headings']:
                if h['level'] > previous_level + 1: errors.append(route + ': heading hierarchy skip')
                previous_level = h['level']
            all_ids.extend(ids)
        if len(all_ids) != len(set(all_ids)): errors.append('duplicate schema entity ids across pages')
        if len({tuple(p['title']) for r,p in result['pages'].items() if r in ROUTES}) != len(ROUTES): errors.append('duplicate page titles')
        if len({tuple(p['description']) for r,p in result['pages'].items() if r in ROUTES}) != len(ROUTES): errors.append('duplicate page descriptions')
        service_nodes = [n for s in result['pages']['service']['structuredData'] for n in s.get('@graph', [s])]
        if sum(n.get('@type') == 'Service' for n in service_nodes) != 1: errors.append('service: Service schema missing')
        if not any('noindex' in x for x in result['pages']['shop']['robots']): errors.append('old shop route must remain noindex')
        contact = result['pages']['contact']
        if contact['canonical'] != [CONTACT_URL]: errors.append('contact: redirect canonical')
        if contact['refreshes'] != [{'content': '0;url=' + CONTACT_URL, 'inHead': True}]: errors.append('contact: zero-second refresh must appear once in head')
        if contact['forms'] or contact['structuredData']: errors.append('contact: obsolete form or schema')
        contact_html = (Path(args.out) / 'contact/index.html').read_text()
        if 'formspree' in contact_html.lower(): errors.append('contact: obsolete Formspree endpoint')
        if CONTACT_URL not in Page(contact_html).links: errors.append('contact: manual fallback link missing')
        if sum(h['level'] == 1 for h in contact['headings']) != 1: errors.append('contact: H1 count')
        if not result['has404']: errors.append('404.html missing')
    print(json.dumps({'publicPages': len(ROUTES), 'brokenInternalLinks': result['brokenInternalLinks'], 'errors': errors}, ensure_ascii=False))
    raise SystemExit(1 if errors else 0)
