import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactLink from "@/components/ContactLink";
import { ScanIcon, HiddenNumberIcon } from "@/components/ServiceIcons";
import { COMPANY } from "@/content/company";
import { PLANS, PRODUCTS } from "@/content/collaboration";
import { OEM_PARTNER_RELEASE as release, OEM_PARTNER_IMAGE, OEM_PARTNER_MANUSCRIPT as manuscript, OEM_PARTNER_PREVIEW, getApprovedOemPartnerRelease } from "@/content/oemPartnerRelease";
import type { ContactPlacement } from "@/lib/analytics/contact";
import { SITE_URL } from "@/lib/seo";

const url = SITE_URL + release.path;
const approved = getApprovedOemPartnerRelease();
const image = OEM_PARTNER_IMAGE;
const breadcrumbs = [
  { name: "HOME", path: "/" },
  { name: "NEWS", path: "/news/" },
  { name: release.title, path: release.path },
];

export const metadata: Metadata = {
  title: { absolute: release.seoTitle },
  description: release.description,
  alternates: { canonical: url },
  robots: approved ? undefined : { index: false },
  openGraph: {
    type: "article",
    title: release.seoTitle,
    description: release.description,
    url,
    siteName: "株式会社QRing｜つながるQR",
    locale: "ja_JP",
    section: release.cat,
    publishedTime: approved?.publishedOn,
    modifiedTime: approved?.modifiedOn ?? approved?.publishedOn,
    images: [{ ...image, alt: release.imageAlt, url: SITE_URL + image.url }],
  },
  twitter: {
    card: "summary_large_image",
    title: release.seoTitle,
    description: release.description,
    images: [{ url: SITE_URL + image.url, alt: release.imageAlt }],
  },
};

const publisher = { "@id": SITE_URL + "/#organization" };
const structuredData = approved && {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage", "@id": url + "#webpage", url,
      name: release.seoTitle, description: release.description, inLanguage: "ja-JP",
      isPartOf: { "@id": SITE_URL + "/#website" }, publisher,
      breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@id": url + "#article" },
    },
    {
      "@type": "NewsArticle", "@id": url + "#article",
      mainEntityOfPage: { "@id": url + "#webpage" },
      headline: release.title, alternativeHeadline: release.subtitle,
      description: release.description,
      image: {
        "@type": "ImageObject", url: SITE_URL + image.url,
        width: image.width, height: image.height,
      },
      datePublished: approved.publishedOn,
      dateModified: approved.modifiedOn ?? approved.publishedOn,
      inLanguage: "ja-JP", articleSection: release.cat,
      author: { "@type": "Organization", ...publisher, name: "株式会社QRing" }, publisher,
    },
    {
      "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
      itemListElement: breadcrumbs.map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, item: SITE_URL + path,
      })),
    },
  ],
};

const audiences = [
  ["ノベルティ・雑貨", "販促品、記念品、キャラクターグッズ、オリジナル商品の企画・製造事業者"],
  ["服飾・革小物", "バッグ、革小物、キーホルダー、ネームタグ、衣類のメーカー"],
  ["ペット関連", "首輪、迷子札、ペット用品メーカー"],
  ["介護・福祉", "介護用品、見守り用品、生活支援用品メーカー"],
  ["印刷・加工", "印刷会社、素材メーカー、加工事業者"],
  ["流通・販売", "商社、卸売、小売、EC事業者"],
];

const faqs = [
  ["商品アイデアの段階でも相談できますか？", "商品企画や試作品の検討段階からご相談いただけます。"],
  ["既存商品に「つながるQR」を組み込むことはできますか？", "商品の素材・形状・用途などに応じて、実現可能性を個別に検討いたします。"],
  ["製造数量や費用に条件はありますか？", "商品仕様や協業形態に応じて、個別にご相談のうえ決定いたします。"],
  ["販売提携のみの相談も可能ですか？", "販売提携や法人顧客への共同提案についてもご相談いただけます。"],
];

const steps = [
  "お問い合わせ",
  "お打ち合わせ・商品アイデアの共有",
  "商品企画・実現可能性の確認・条件調整",
  "合意内容に基づく共同商品開発・協業開始",
];

const serviceSteps = [
  { title: "QRコードをスキャン", Icon: ScanIcon },
  { title: "発信ボタン「電話をかける」をタップ", Icon: ScanIcon },
  { title: "お互いの電話番号を知らせずに通話", Icon: HiddenNumberIcon },
];

const productWidths = { bag: 267, keys: 264, pet: 265, clothing: 264 };
const inlineLink = "link-underline text-deepmoss";

function ReleaseSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-ink/10 pt-8 md:pt-10">
      <h2 id={id} className="mb-6 font-serif text-2xl font-light leading-relaxed md:text-3xl">{title}</h2>
      <div className="body-jp space-y-5">{children}</div>
    </section>
  );
}

function ContactButton({ placement }: { placement: Extract<ContactPlacement, `news-oem-partner-${string}`> }) {
  return (
    <ContactLink placement={placement} className="inline-flex max-w-full items-center gap-3 bg-moss px-6 py-4 text-sm leading-relaxed text-ivory hover:bg-deepmoss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss">
      協業に関するお問い合わせ <span aria-hidden="true">→</span>
    </ContactLink>
  );
}

function Manuscript({ paragraphs }: { paragraphs: readonly string[] }) {
  return paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

export default function OemPartnerRecruitmentPage() {
  if (!approved && !OEM_PARTNER_PREVIEW) notFound();

  return (
    <>
      {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />}
      <article className="pb-24 pt-36 md:pb-32 md:pt-48">
        <div className="container-wide max-w-5xl">
          <nav aria-label="パンくずリスト" className="mb-8 text-xs leading-relaxed text-ink/65">
            <ol className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              {breadcrumbs.slice(0, -1).map(({ path, name }) => (
                <li key={path}><Link href={path} className="link-underline">{name}</Link><span aria-hidden="true" className="ml-3">/</span></li>
              ))}
              <li aria-current="page">{release.title}</li>
            </ol>
          </nav>
          <header className="mb-12 md:mb-16">
            <p className="flex flex-wrap items-baseline gap-4 text-sm text-ink/65">
              {approved
                ? <time dateTime={approved.publishedOn}>{approved.publishedOn.replaceAll("-", ".")}</time>
                : <span>公開前プレビュー</span>}
              <span>{release.cat}</span>
            </p>
            <h1 className="mt-6 font-serif text-[clamp(26px,3.5vw,44px)] font-light leading-[1.7]">{release.title}</h1>
            <p className="body-jp mt-4 text-base md:text-lg">{release.subtitle}</p>
            <figure className="mt-8">
              <Image src={image.url} alt={release.imageAlt} width={image.width} height={image.height} priority className="aspect-video w-full object-contain" />
              <figcaption className="mt-2 text-xs text-ink/65">商品イメージ</figcaption>
            </figure>
            <div className="body-jp mt-8 space-y-4"><Manuscript paragraphs={manuscript.introduction} /></div>
            <div className="mt-6"><ContactButton placement="news-oem-partner-top" /></div>
          </header>

          <div className="space-y-12 md:space-y-16">
            <ReleaseSection id="background" title="パートナー募集の背景">
              <Manuscript paragraphs={manuscript.background} />
            </ReleaseSection>

            <ReleaseSection id="service" title="つながるQRとは">
              <Manuscript paragraphs={manuscript.service} />
              <ol className="grid gap-4 sm:grid-cols-3">
                {serviceSteps.map(({ title, Icon }, index) => (
                  <li key={title} className="border-y border-ink/10 py-4">
                    <span className="flex items-center gap-3 font-serif text-sm text-moss">
                      {String(index + 1).padStart(2, "0")} <span className="block size-6"><Icon /></span>
                    </span>
                    <h3 className="mt-3 font-serif text-lg leading-relaxed">{title}</h3>
                  </li>
                ))}
              </ol>
              <h3 className="font-serif text-lg">主な特徴</h3>
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {manuscript.features.map((feature) => <li key={feature} className="border-t border-ink/10 py-2 text-sm">{feature}</li>)}
              </ul>
              <p><Link href="/service/" className={inlineLink}>つながるQRのサービス紹介</Link></p>
            </ReleaseSection>

            <ReleaseSection id="products" title="想定する共同商品開発">
              <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {PRODUCTS.map((product, index) => (
                  <div key={product.image} className="min-w-0">
                    <figure>
                      <Image src={`/images/collaboration/${product.image}.webp`} alt={product.alt} width={productWidths[product.image]} height={119} sizes="(min-width: 1024px) 460px, (min-width: 640px) 46vw, 100vw" className="h-auto w-full" />
                      <figcaption className="mt-1 text-xs text-ink/65">商品イメージ</figcaption>
                    </figure>
                    <h3 className="mt-3 font-serif text-lg">{product.image === "clothing" ? "衣類・介護・福祉用品" : product.title}</h3>
                    <p className="mt-2 text-sm">{manuscript.products[index]}</p>
                  </div>
                ))}
              </div>
              <h3 className="font-serif text-lg">ノベルティ・オリジナルグッズ</h3>
              <p>{manuscript.novelty}</p>
              <p>{manuscript.productNote}</p>
            </ReleaseSection>

            <ReleaseSection id="audiences" title="募集対象">
              <table aria-labelledby="audiences" className="w-full table-fixed border-collapse text-left text-sm leading-relaxed md:text-base">
                <thead><tr className="border-b border-ink/20"><th scope="col" className="w-[34%] py-3 pr-3 sm:w-48">分野</th><th scope="col" className="py-3">募集対象</th></tr></thead>
                <tbody>
                  {audiences.map(([field, audience]) => (
                    <tr key={field} className="border-b border-ink/10">
                      <th scope="row" className="break-words py-3 pr-3 align-top font-medium">{field}</th>
                      <td className="break-words py-3 align-top">{audience}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>{manuscript.audienceNote}</p>
            </ReleaseSection>

            <ReleaseSection id="partnership" title="想定する協業内容">
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {manuscript.partnershipItems.map((item) => <li key={item} className="border-t border-ink/10 py-2 text-sm">{item}</li>)}
              </ul>
              <Manuscript paragraphs={manuscript.partnership} />
              <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                <div className="border-t border-ink/10 pt-4">
                  <h3 className="font-serif text-lg">協業パートナー</h3>
                  <p className="mt-2">商品企画力・製造技術・販売網</p>
                </div>
                <div className="border-t border-ink/10 pt-4">
                  <h3 className="font-serif text-lg">株式会社QRing</h3>
                  <p className="mt-2">つながるQR・プライバシー電話番号・サービス運用</p>
                </div>
                <p className="border-y border-ink/10 py-4 font-serif text-lg text-deepmoss sm:col-span-2">双方の強みを組み合わせた共同商品開発と、新たな販売機会の創出</p>
              </div>
              <p>役割分担は想定であり、個別協議により決定します。</p>
              <ContactButton placement="news-oem-partner-middle" />
            </ReleaseSection>

            <ReleaseSection id="plans" title="協業プラン">
              <div className="grid gap-6 sm:grid-cols-2">
                {PLANS.map((plan, index) => (
                  <div key={plan.title} className="border-y border-ink/10 py-5">
                    <h3 className="font-serif text-xl text-deepmoss">{plan.title}</h3>
                    <p className="mt-3">{manuscript.plans[index]}</p>
                  </div>
                ))}
              </div>
              <Manuscript paragraphs={manuscript.conditions} />
            </ReleaseSection>

            <ReleaseSection id="process" title="協業までの流れ">
              <ol>
                {steps.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-5 border-b border-ink/10 py-4">
                    <span className="font-serif text-lg text-moss">{String(index + 1).padStart(2, "0")}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </ReleaseSection>

            <ReleaseSection id="faq" title="よくあるご質問">
              {faqs.map(([question, answer]) => (
                <div key={question} className="border-b border-ink/10 pb-4">
                  <h3 className="font-medium">{question}</h3>
                  <p className="mt-2">{answer}</p>
                </div>
              ))}
            </ReleaseSection>

            <ReleaseSection id="outlook" title="今後の展開">
              <Manuscript paragraphs={manuscript.outlook} />
            </ReleaseSection>

            <ReleaseSection id="representative" title="代表コメント">
              <figure className="border-l border-moss/40 pl-5 md:pl-8">
                <blockquote className="space-y-3 font-serif leading-loose"><Manuscript paragraphs={manuscript.representativeComment} /></blockquote>
                <figcaption className="mt-4 text-sm text-ink/65">{manuscript.representativeCredit}</figcaption>
              </figure>
            </ReleaseSection>

            <ReleaseSection id="company" title="会社概要">
              <dl>
                {COMPANY.filter(({ k }) => k !== "資本金" && k !== "主要取引銀行").map(({ k, v }) => (
                  <div key={k} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3 border-b border-ink/10 py-3">
                    <dt className="font-medium">{k}</dt><dd>{k === "事業内容" ? manuscript.business : v}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3 border-b border-ink/10 py-3">
                  <dt className="font-medium">公式サイト</dt><dd><Link href="/" className={inlineLink}>{SITE_URL}</Link></dd>
                </div>
              </dl>
            </ReleaseSection>

            <ReleaseSection id="contact" title="本件に関するお問い合わせ">
              <p>{manuscript.contact}</p>
              <p><Link href="/collaboration/" className={inlineLink}>企業向けCOLLABORATIONページを見る</Link></p>
              <ContactButton placement="news-oem-partner-bottom" />
              <p className="text-xs text-ink/65">{manuscript.imageNote}</p>
            </ReleaseSection>
          </div>
          <Link href="/news/" className="link-underline mt-12 inline-block text-sm text-moss">お知らせ一覧へ戻る →</Link>
        </div>
      </article>
    </>
  );
}
