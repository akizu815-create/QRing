import ContactLink from "@/components/ContactLink";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MIMARU_PRESS_RELEASE as release } from "@/content/mimaruPressRelease";
import { pageMetadata, SEO_PAGES, SITE_URL } from "@/lib/seo";

const url = `${SITE_URL}${release.path}`;
const baseMetadata = pageMetadata("mimaru");

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    type: "article",
    publishedTime: release.publishedOn,
    modifiedTime: release.publishedOn,
    section: release.cat,
  },
};

const breadcrumbs = [
  { name: "HOME", path: "/" },
  { name: "NEWS", path: "/news/" },
  { name: release.title, path: release.path },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: SEO_PAGES.mimaru.title,
      description: SEO_PAGES.mimaru.description,
      inLanguage: "ja-JP",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "NewsArticle",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      headline: release.title,
      alternativeHeadline: release.subtitle,
      description: release.description,
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}${release.hotelImage.url}`,
        width: release.hotelImage.width,
        height: release.hotelImage.height,
        creditText: "株式会社コスモスホテルマネジメント",
      },
      datePublished: release.publishedOn,
      dateModified: release.publishedOn,
      inLanguage: "ja-JP",
      articleSection: release.cat,
      author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "株式会社QRing" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map(({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: `${SITE_URL}${path}`,
      })),
    },
  ],
};

const overview = [
  ["実施施設", "MIMARU 東京 浅草 STATION"],
  ["実施期間", "2026年12月2日～31日"],
  ["対象", "施設宿泊者"],
  ["実施内容", "宿泊者へ専用QRシールを配布し、紛失物発見時の連絡手段として活用"],
];

const section = "border-t border-ink/10 pt-8 md:pt-10";
const subheading = "mb-6 font-serif text-2xl font-light leading-relaxed md:text-3xl";
const imageRow = "grid items-start gap-8 md:grid-cols-[3fr_2fr] md:gap-12";

export default function MimaruPressReleasePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article className="pb-24 pt-36 md:pb-32 md:pt-48">
        <div className="container-wide max-w-5xl">
          <nav aria-label="パンくずリスト" className="mb-8 text-xs text-ink/65">
            <Link href="/" className="link-underline">HOME</Link>
            <span aria-hidden="true" className="mx-3">/</span>
            <Link href="/news/" className="link-underline">NEWS</Link>
          </nav>
          <header className="mb-10 md:mb-14">
            <p className="flex items-baseline gap-4 text-sm text-ink/65">
              <time dateTime={release.publishedOn}>{release.publishedOn.replaceAll("-", ".")}</time>
              <span>{release.cat}</span>
            </p>
            <h1 className="mt-6 font-serif text-[clamp(26px,3.5vw,44px)] font-light leading-[1.7]">{release.title}</h1>
            <p className="body-jp mt-4 text-base md:text-lg">{release.subtitle}</p>
          </header>
          <div className="space-y-12 md:space-y-16">
            <section className={section}>
              <h2 className={subheading}>「つながるQR」とは</h2>
              <div className={imageRow}>
                <div className="body-jp space-y-5">
                  <p>「つながるQR」は、QRコードをスキャンすることで、発見者が自身の電話番号を相手に知らせることなく、指定された連絡先へ電話をかけることができるサービスです。</p>
                  <p>忘れ物・紛失物のほか、高齢者の見守りやペットの迷子対策など、さまざまなシーンでの活用が期待されています。</p>
                </div>
                <figure className="mx-auto w-full max-w-64 text-center">
                  <Image src={release.sticker} width={1166} height={1166} alt="MIMARUとつながるQRの専用シールのイメージ" className="h-auto w-full" />
                  <figcaption className="mt-3 text-sm text-ink/65">実証実験で配布する専用シール（イメージ）</figcaption>
                </figure>
              </div>
            </section>

            <section className={section}>
              <h2 className={subheading}>ご利用の流れ</h2>
              <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
                {release.steps.map((step, index) => (
                  <li key={step.image}>
                    <p className="mb-3 font-serif text-sm tracking-[0.2em] text-moss">STEP {String(index + 1).padStart(2, "0")}</p>
                    <Image src={step.image} width={1536} height={1024} alt={step.alt} className="h-auto w-full" />
                    <h3 className="body-jp mt-3">{step.title}</h3>
                  </li>
                ))}
              </ol>
            </section>

            <section className={section}>
              <h2 className={subheading}>MIMARUでの実証実験</h2>
              <div className={imageRow}>
                <div className="body-jp space-y-5">
                  <p>株式会社QRingは、株式会社コスモスホテルマネジメントが運営するMIMARU 東京 浅草 STATIONにて、宿泊者の忘れ物・紛失物対策を目的とした「つながるQR」の実証実験を2026年12月2日より実施します。</p>
                  <p>本実証実験では、宿泊者へ専用のQRシールを配布し、持ち物の紛失時に、発見者がQRコードをスキャンすることで、電話番号を明かさずにホテルへ直接連絡できる仕組みの有効性を検証します。</p>
                </div>
                <figure>
                  <Image src={release.hotelImage.url} width={release.hotelImage.width} height={release.hotelImage.height} alt={release.hotelImage.alt} className="h-auto w-full" />
                  <figcaption className="mt-3 text-sm leading-relaxed text-ink/65">
                    MIMARU 東京 浅草 STATION（外観）<br />
                    {release.photoCredit}
                  </figcaption>
                </figure>
              </div>
            </section>

            <section className={section}>
              <h2 className={subheading} id="overview">実証実験の概要</h2>
              <table aria-labelledby="overview" className="body-jp w-full border-collapse text-left">
                <tbody>
                  {overview.map(([label, value]) => (
                    <tr key={label} className="border-b border-ink/10">
                      <th scope="row" className="w-24 py-4 pr-4 align-top text-sm font-medium md:w-40">{label}</th>
                      <td className="py-4">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className={section}>
              <h2 className={subheading}>今後について</h2>
              <p className="body-jp">本実証実験を通じて、宿泊者・発見者・ホテルそれぞれにとって使いやすい仕組みとなるかを検証し、今後のサービス改善および展開可能性を検討してまいります。</p>
            </section>

            <section className={section}>
              <h2 className={subheading}>関連ページ</h2>
              <ul className="space-y-4 text-sm text-moss">
                <li><Link href="/service/" className="link-underline">つながるQRのサービス紹介</Link></li>
                <li><Link href="/collaboration/" className="link-underline">企業向けコラボ・カスタム商品開発</Link></li>
                <li><ContactLink placement="news-mimaru-contact" className="link-underline">お問い合わせ</ContactLink></li>
              </ul>
            </section>
          </div>
          <Link href="/news/" className="link-underline mt-12 inline-block text-sm text-moss">お知らせ一覧へ戻る →</Link>
        </div>
      </article>
    </>
  );
}
