"""Editorial review assistance, not entity recognition or publication authorization.

Only public-facing fields are scanned. Internal research excerpts may name a
company, but that does not authorize copying its name/URL into a public article.
"""
import re
import unicodedata
from urllib.parse import urlsplit

PREVIOUS_VERSION = 'column-naming-policy-20261128-v2'
VERSION = 'column-naming-policy-20270101-v3'
APPLIES_FROM = '2027-01-01'
OFFICIAL_SOURCE_REFERENCE = 'docs/column-editorial-policy/README.md#公開する出典と内部の事実確認'
CHECK = 'human-third-party-names-images-and-incident-facts-v2'
PUBLIC_FIELDS = ('title','seoTitle','metaDescription','summary','introduction','sections',
                 'sources','relatedLinks','relatedService','image','tags','openGraph','structuredData')
RESTRICTED = ('Google','Apple','Android','iPhone','iOS','LINE','AirTag','Tile','MAMORIO',
              'ChatGPT','OpenAI','Gemini','Claude','Anthropic','Microsoft','Amazon',
              'Facebook','Instagram','TikTok','ソフトバンク',
              'NTTドコモ','KDDI','楽天','PHP研究所')
QR_CONTEXT_NAMES = ('デンソーウェーブ','デンソー')
QR_CONTEXT_HOSTS = ('qrcode.com','denso-wave.com')
EXPERT_CONTEXT_HOSTS = ('jpn-geriat-soc.or.jp','jpc.or.jp')
CONDITIONAL = ('NHK','日本郵便','郵便局','NTT','JR','Suica')
PRIVATE_HOSTS = ('google.com','apple.com','line.me',
                 'openai.com','anthropic.com','microsoft.com','amazon.co.jp','amazon.com',
                 'mamorio.jp','tile.com','softbank.jp','docomo.ne.jp','docomo.jp','kddi.com')
CONDITIONAL_HOSTS = ('nhk.or.jp','japanpost.jp','ntt-east.co.jp','ntt-west.co.jp',
                     'jreast.co.jp','jr-central.co.jp','westjr.co.jp','jrkyushu.co.jp')
INCIDENT_WORDS = ('脆弱性','サイバー攻撃','不正アクセス','情報漏えい','個人情報漏洩',
                  '個人情報漏えい','サービス停止','システム障害')
GENERATION_RULES = '''特定の民間企業・商品・サービス・ホテル・スマートタグ・GPS機器・AI/通信/ITサービスを名指しで紹介・評価・宣伝・批判する記事は原則制作しない。主題は社会課題、生活上の疑問、科学、技術、制度、文化、心理、プライバシー等にする。国・行政・自治体・公的機関・大学・研究機関・法令・行政制度・公共サービス・公共性の高い社会インフラ、PHPやQRコード等の技術/規格名称、株式会社QRing・つながるQRは掲載可能。NHK・日本郵便・郵便局・NTT・JR・Suica等は公共性の高い事業の説明に必要な範囲だけ。一般の民間サービスを公共インフラと自己判断しない。協業先・実証先も代表者の個別承認なしに公開しない。民間企業の公式発表は内部の事実確認に利用できるが、その社名・サービス名・URLを公開出典へ自動転載しない。公的機関・大学・研究機関・公式技術文書・原著論文を優先するが、企業の公式技術文書であることだけで名称/URLの公開を許可しない。公開できる出典がない主張は意味を歪めず修正するか掲載しない。時事では脆弱性の存在/実悪用/不正アクセス/漏えい確認/漏えい可能性/調査中/予防停止/被害による停止/通常障害を厳格に区別し、公式資料にない因果関係を推測しない。企業の被害を批判や自社優位性の材料にしない。広告目的でない学会・信頼できる公益法人等の専門資料、公共インフラ（NTTの171/web171）、QRコード開発史・技術仕様に必要なデンソー/デンソーウェーブの名称・開発元一次資料、正当な商標・権利帰属表示は代表者承認済みの恒久例外。必要性・原文・非広告目的を確認し、他の商品紹介・企業評価へ拡張しない。画像の文字・マークは判読できた場合だけ他社名/ロゴと判定し、推測しない。この方針は本文だけでなくタイトル・見出し・SEO・概要・参考資料・内外リンク・画像内文字/ロゴ・alt・OGP・構造化データにも適用する。個別判断は承認せずレビューへ回す。'''

OFFICIAL_SOURCE_RULES = (
    '2026年12月2日の恒久例外：民間企業の公式一次資料は、製品・端末の仕様、操作方法、技術的な仕組みを'
    '裏付ける具体的な主張に必要な場合だけ公開出典の候補とする。公式発行主体、原文の該当箇所、'
    '機種・版など適用条件、主張と出典IDの対応を確認し、企業名・製品名は正確な説明に必要な範囲に限る。'
    '購入や他社サービスへの誘導、競合の紹介、企業・製品の評価や宣伝は対象外。'
    '内部確認用の資料は公開出典と分け、条件外・未確認の資料に依存する掲載は保留する。'
    'AIは候補と出典IDを提示し、掲載可否は人が判断する。'
)


def policy_version(published_at):
    return VERSION if published_at and published_at >= APPLIES_FROM else PREVIOUS_VERSION


def under(host, domain):
    return host == domain or host.endswith('.'+domain)

def public_host(host):
    return under(host,'pref.okayama.jp') or under(host,'qring.jp') or any(
        host.endswith('.'+suffix) for suffix in ('go.jp','lg.jp','ac.jp','edu','gov','gov.uk','gov.au'))

def strings(value, path):
    if isinstance(value,str): yield path,value
    elif isinstance(value,list):
        for i,v in enumerate(value): yield from strings(v,f'{path}[{i}]')
    elif isinstance(value,dict):
        for k,v in value.items(): yield from strings(v,f'{path}.{k}')

def term_in(term, text):
    term=unicodedata.normalize('NFKC',term).casefold()
    if term.isascii(): return bool(re.search(r'(?<![a-z0-9])'+re.escape(term)+r'(?![a-z0-9])',text))
    return term in text

def scan(article, related=()):
    findings=[]
    values=[(p,s) for key in PUBLIC_FIELDS for p,s in strings(article.get(key),key)]
    for i,a in enumerate(related):
        if a['id'] in article.get('relatedArticleIds',[]): values.append((f'relatedArticleIds[{i}].title',a['title']))
    for field,raw in values:
        text=unicodedata.normalize('NFKC',raw).casefold()
        # An internal asset path/URL is not a claim that a brand is absent in pixels.
        if field.endswith('.src') and raw.startswith('/'): continue
        urls=re.findall(r'https?://[^\s<>\"\)]+',raw)
        for url in urls:
            host=(urlsplit(url).hostname or '').lower()
            if any(under(host,d) for d in QR_CONTEXT_HOSTS): kind='qr-development-context'
            elif any(under(host,d) for d in EXPERT_CONTEXT_HOSTS): kind='expert-material-context'
            elif any(under(host,d) for d in PRIVATE_HOSTS): kind='private-source'
            elif any(under(host,d) for d in CONDITIONAL_HOSTS): kind='public-infrastructure-context'
            elif public_host(host): continue
            else: kind='source-owner-review'
            findings.append({'kind':kind,'field':field,'value':url})
        if raw.startswith(('https://','http://')): continue
        for name in RESTRICTED:
            if term_in(name,text): findings.append({'kind':'restricted-name','field':field,'value':name})
        for name in QR_CONTEXT_NAMES:
            if term_in(name,text): findings.append({'kind':'qr-development-context','field':field,'value':name})
        for name in CONDITIONAL:
            if term_in(name,text): findings.append({'kind':'public-infrastructure-context','field':field,'value':name})
        own_removed=text.replace('株式会社qring','').replace('株式会社 qring','')
        own_removed=re.sub(r'株式会社\s*(?:デンソーウェーブ|デンソー)', '', own_removed)
        if re.search(r'株式会社|有限会社|合同会社',own_removed):
            findings.append({'kind':'company-owner-review','field':field,'value':raw[:180]})
        if any(w in raw for w in INCIDENT_WORDS):
            findings.append({'kind':'incident-facts-review','field':field,'value':raw[:180]})
    version = policy_version(article.get('publishedAt'))
    return {'policyVersion':version,'humanReviewRequired':True,'findings':findings,
            **({'officialSourceReference': OFFICIAL_SOURCE_REFERENCE} if version == VERSION else {}),
            'limits':['Known-name/domain matches only; not exhaustive entity recognition',
                      'Image pixels/logos, live redirects, factual causality and public-interest necessity require human review',
                      'OGP/JSON-LD generated from article metadata and shared layout require rendered-output review']}

def review_record(article, attested, note='', representative_reference='', related=()):
    if not isinstance(note,str) or not isinstance(representative_reference,str) or max(len(note),len(representative_reference))>2000: raise ValueError('Invalid policy review record')
    if attested is not True: raise ValueError('Explicit naming-policy, image/logo and incident-fact review required')
    report=scan(article,related)
    if report['findings'] and not note.strip(): raise ValueError('Record the naming-policy review and source/context decisions')
    restricted=any(f['kind'] in ('restricted-name','private-source','company-owner-review','source-owner-review') for f in report['findings'])
    if restricted and not representative_reference.strip():
        raise ValueError('Remove restricted public names/URLs or record representative individual approval reference')
    if representative_reference.strip() == OFFICIAL_SOURCE_REFERENCE:
        if report['policyVersion'] != VERSION:
            raise ValueError('Use the existing review procedure for pre-2027 articles')
        url_findings = [f for f in report['findings'] if f['kind'] in ('private-source', 'source-owner-review')]
        if not url_findings or any(not re.fullmatch(r'sources\[\d+\]\.href', f['field']) for f in url_findings):
            raise ValueError('The official primary-source reference only covers technical citations in sources')
        claimed_sources = {source_id for claim in article.get('claims', []) for source_id in claim.get('sourceIds', [])}
        note_lines = note.splitlines()
        for finding in url_findings:
            index = int(finding['field'].split('[')[1].split(']')[0])
            source_id = article['sources'][index].get('id')
            if source_id not in claimed_sources:
                raise ValueError('Link every official primary source to a claim before review')
            if f'出典ID: {source_id}' not in note_lines:
                raise ValueError('Record the official primary-source decision for every cited source ID')
        decisions = [line for line in note_lines if line.startswith('掲載判断:')]
        if decisions != ['掲載判断: 適用可']:
            raise ValueError('Hold publication until the reviewer confirms the official primary-source conditions')
    return {'policyVersion':report['policyVersion'],'revision':article['contentRevision'],'note':note.strip(),
            'representativeApprovalReference':representative_reference.strip(),'findings':report['findings'],
            'authorizationNotice':'Human reviewer records the evidence reference; this is not authenticated representative approval'}


def restricted_topic(text):
    return any(f['kind'] in ('restricted-name','company-owner-review','private-source','qr-development-context') for f in scan({'title':text})['findings'])
