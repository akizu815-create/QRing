import { MIMARU_PRESS_RELEASE } from "@/content/mimaruPressRelease";
import { NEWMARKET_SUPPORT } from "@/content/newmarketSupport";
import type { Metadata } from "next";

export const SITE_URL = "https://www.qring.jp";

// 公開する正規URL・メタ情報を共有し、canonical / sitemap / JSON-LD を一致させる。
export const SEO_PAGES = {
  mimaru: {
    path: MIMARU_PRESS_RELEASE.path,
    title: `${MIMARU_PRESS_RELEASE.title}｜株式会社QRing`,
    description: MIMARU_PRESS_RELEASE.description,
  },
  newmarket: {
    path: NEWMARKET_SUPPORT.path,
    title: NEWMARKET_SUPPORT.title,
    description: NEWMARKET_SUPPORT.paragraphs[0],
  },
  "home": {
    "path": "/",
    "title": "つながるQR｜高齢者・ペットの見守りと落とし物対策｜番号非公開で通話",
    "description": "高齢者の外出時の見守り、犬・猫の迷子、鍵・財布などの紛失への備えに。つながるQRは、見つけた方がQRコードをスキャンし、電話番号をお互いに公開せず、ご家族・飼い主・持ち主と通話できるサービスです。専用アプリ不要。一般向けは正式リリース準備中です。"
  },
  "belongings": {
    "path": "/use-cases/belongings/",
    "title": "落とし物・忘れ物対策にQRタグ｜番号を公開せず通話｜つながるQR",
    "description": "鍵・財布・バッグの紛失や置き忘れへの備えに。つながるQRは、持ち物のQRコードを拾った方がスキャンし、持ち主と電話番号をお互いに公開せず通話できるサービスです。位置を探すタグとの違い、使い方、料金をご案内します。"
  },
  "pets": {
    "path": "/use-cases/pets/",
    "title": "犬・猫の迷子対策｜電話番号を公開しないQRコード迷子札｜つながるQR",
    "description": "犬や猫の迷子に備えるための連絡方法をご紹介。迷子札に電話番号を書くことへの不安や、マイクロチップとの役割の違いを解説。QRコードで飼い主と直接通話できる、つながるQRの活用例です。"
  },
  "elderly": {
    "path": "/use-cases/elderly/",
    "title": "高齢者の見守りQRコード｜認知症の外出・迷子対策｜つながるQR",
    "description": "認知症のあるご家族など、外出先での迷子・行方不明に備える連絡手段。つながるQRは、身につけたQRコードを発見者がスキャンし、お互いの電話番号を公開せずご家族と通話できるサービスです。仕組みやGPS見守りとの違いをご紹介します。"
  },
  "about": {
    "path": "/about/",
    "title": "会社概要・企業理念｜株式会社QRing",
    "description": "人の善意を、行動につなぐ。株式会社QRingの企業理念、つながるQRを通じた取り組み、代表取締役 木津愛子の挨拶、会社概要をご紹介します。"
  },
  "service": {
    "path": "/service/",
    "title": "QRコードで電話番号を公開せず通話する仕組み｜つながるQR",
    "description": "QRコードを見つけた方と登録先を、プライバシー電話番号でつなぐ「つながるQR」。お互いの番号を公開せず通話する仕組み、登録者・発見者の使い方、料金をご案内します。日本国内向け。一般向けは正式リリース準備中です。"
  },
  "guides": {
    "path": "/column/",
    "title": "見守り・紛失対策・地域の安心を考えるコラム｜つながるQR",
    "description": "個人・家族、自治体・公共機関、企業・施設の皆さまへ。高齢者の見守り、落とし物、ペットの迷子、地域課題、プライバシーについて、対策の役割と検討事項を解説します。"
  },
  "municipalColumns": {
    "path": "/column/audience/municipal/",
    "title": "自治体・公共機関向けコラム｜地域の見守りと実証の検討｜つながるQR",
    "description": "地域福祉・高齢者見守り・地域安全・行政DX・実証実験を検討する自治体・公共機関の皆さまへ。既存施策の役割、発見後の連絡体制、導入・評価の検討事項を扱うコラムです。"
  },
  "elderlyGuide": {
    "path": "/column/elderly-monitoring/",
    "title": "離れて暮らす親の見守り方法｜安否確認・センサー・GPSの選び方",
    "description": "離れて暮らす親の見守り、何から始める？電話やメッセージによる安否確認、センサー・カメラ・GPSなどの特徴と、本人の負担を抑えた選び方を紹介します。"
  },
  "belongingsGuide": {
    "path": "/column/lost-item-preparation/",
    "title": "鍵・財布の紛失対策｜なくさない工夫と見つかった後の備え",
    "description": "鍵や財布をなくさないために、今日からできる紛失対策をご紹介。置き場所や外出前の確認習慣、紛失防止タグの特徴、拾った方から連絡を受ける方法まで解説します。"
  },
  "price": {
    "path": "/price/",
    "title": "つながるQRの料金案内｜株式会社QRing",
    "description": "つながるQRの料金案内。登録料・月額基本料は0円。通話が成立したとき、登録者に1回のご利用（1セッション）につき880円（税込）。見つけた方にサービス利用料はかかりません。QRタグ・シール等の商品代金は別途。"
  },
  "news": {
    "path": "/news/",
    "title": "お知らせ・メディア掲載情報｜株式会社QRing",
    "description": "QRingからの最新のお知らせ、リリース情報、イベント情報。"
  },
  "faq": {
    "path": "/faq/",
    "title": "つながるQRのよくあるご質問｜株式会社QRing",
    "description": "つながるQRのサービス内容や使い方、料金、お支払いなどについて、よくあるご質問をまとめました。"
  },
  "municipalities": {
    "path": "/municipalities/",
    "title": "自治体向け認知症高齢者の見守り・QRコード連絡サービス｜つながるQR",
    "description": "認知症高齢者の見守りや発見後の家族への連絡を支援する「つながるQR」。電話番号を公開せず直接通話でき、管理者画面で利用状況も確認可能。自治体での導入や費用負担方法をご相談いただけます。"
  },
  "collaboration": {
    "path": "/collaboration/",
    "title": "協業・事業連携｜つながるQR｜株式会社QRing",
    "description": "「つながるQR」を活用した企業・団体との協業をご案内。介護、ペット、紛失対策、ノベルティなどの分野で、共同商品開発やOEM、販売・サービス連携、実証実験をご相談いただけます。"
  },
  "terms": {
    "path": "/terms/",
    "title": "つながるQR 利用規約｜株式会社QRing",
    "description": "株式会社QRingが提供する「つながるQR」の利用規約です。"
  },
  "privacy": {
    "path": "/privacy/",
    "title": "つながるQR プライバシーポリシー｜株式会社QRing",
    "description": "株式会社QRingが提供する「つながるQR」のプライバシーポリシーです。"
  },
  "law": {
    "path": "/law/",
    "title": "特定商取引法に基づく表記｜株式会社QRing",
    "description": "株式会社QRingの特定商取引法に基づく表記です。"
  }
} as const;

export type SeoPage = keyof typeof SEO_PAGES;

// Existing approved page artwork only. Declare native dimensions without transforming the artwork.
export const PAGE_SOCIAL_IMAGES: Partial<Record<SeoPage, { url: string; width: number; height: number; alt: string }>> = {
  mimaru: MIMARU_PRESS_RELEASE.hotelImage,
  home: { url: "/images/hero-clean.webp", width: 1586, height: 992, alt: "女性、犬とバッグ。つながるQRの活用イメージ" },
  service: { url: "/images/service-hero-lost-bag.webp", width: 1672, height: 941, alt: "バッグのQRタグから持ち主へ連絡するイメージ" },
  price: { url: "/images/session-same-caller.webp", width: 1774, height: 887, alt: "同じ登録者と発見者が通話するイメージ" },
  elderly: { url: "/images/municipalities-hero.webp", width: 1672, height: 941, alt: "高齢の女性と家族が並んで歩くイメージ" },
  pets: { url: "/images/pets/hero.webp", width: 1536, height: 864, alt: "QRタグを身につけた犬と飼い主のイメージ" },
  belongings: { url: "/images/belongings/keys.webp", width: 1536, height: 921, alt: "QRタグ付きキーケースと鍵" },
  municipalities: { url: "/images/municipalities-hero.webp", width: 1672, height: 941, alt: "高齢者の外出と地域の見守りのイメージ" },
  collaboration: { url: "/images/collaboration/hero.webp", width: 776, height: 344, alt: "QRタグを組み合わせたバッグと小物のイメージ" },
  about: { url: "/images/about-vision-city-walk.webp", width: 1672, height: 941, alt: "人々が行き交う緑のある街並み" },
  faq: { url: "/images/hero-clean.webp", width: 1586, height: 992, alt: "つながるQRの活用イメージ" },
  news: { url: "/images/hero-clean.webp", width: 1586, height: 992, alt: "つながるQRの活用イメージ" },
};

export function pageMetadata(key: SeoPage): Metadata {
  const page = SEO_PAGES[key];
  const image = PAGE_SOCIAL_IMAGES[key];
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.path,
      siteName: "株式会社QRing｜つながるQR",
      locale: "ja_JP",
      type: "website",
      ...(image ? { images: [{ ...image, url: `${SITE_URL}${image.url}` }] } : {}),
    },
    ...(image ? { twitter: {
      card: "summary_large_image" as const,
      title: page.title,
      description: page.description,
      images: [{ url: `${SITE_URL}${image.url}`, alt: image.alt }],
    } } : {}),
  };
}
