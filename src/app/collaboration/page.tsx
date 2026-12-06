import NewmarketSupportPlacement from "@/components/NewmarketSupportPlacement";
import Image from "next/image";
import PageStructuredData from "@/components/PageStructuredData";
import { pageMetadata } from "@/lib/seo";

const CONTACT_URL = "https://axb.qring.jp/contact";
const CONTACT_LABEL = "協業・事業連携について相談する";
const label = "eyebrow";
const sectionHeading = "mt-4 font-serif text-[clamp(25px,2.7vw,36px)] font-light leading-[1.6]";

const PRODUCTS = [
  { no: "01", title: "バッグ・革小物", description: "", image: "bag", alt: "QRタグを付けたバッグの協業商品イメージ" },
  { no: "02", title: "キーホルダー・ネームタグ", description: "", image: "keys", alt: "鍵とQR付きキーホルダーの協業商品イメージ" },
  { no: "03", title: "ペット用品", description: "首輪や迷子札などに、飼い主へつながる仕組みを。", image: "pet", alt: "QRタグを取り付けた首輪の協業商品イメージ" },
  { no: "04", title: "衣類・生活用品", description: "アイロン接着式QRシールなどで、見守りや紛失対策に役立つ商品づくりに。", image: "clothing", alt: "白い衣類の襟裏にQRシールを直接貼り付けた協業商品イメージ" },
] as const;

const PARTNERS = [
  { en: "SENIOR & CARE", title: "自由な外出を、支える。", audience: "福祉用具・介護用品・高齢者向け衣類・見守り関連企業" },
  { en: "PET", title: "大切な家族と、いつまでも。", audience: "ペット用品・保険・関連サービス" },
  { en: "LOST & FOUND", title: "持ち物と、持ち主をつなぐ。", audience: "バッグ・革小物・傘・生活雑貨・旅行用品" },
  { en: "NOVELTY & PROMOTION", title: "贈るものに、新しい価値を。", audience: "ノベルティ・販促品・広告・印刷関連企業" },
  { en: "EVENT & ENTERTAINMENT", title: "楽しい時間を、もっと自由に。", audience: "イベント企画・運営・レジャー施設" },
  { en: "KIDS & EDUCATION", title: "子どもの毎日に、安心を。", audience: "ランドセル・子ども用品・教育" },
  { en: "TRAVEL & HOSPITALITY", title: "旅先でも、途切れないつながり。", audience: "ホテル・鉄道・旅行・観光・商業施設" },
  { en: "CHARACTER & IP", title: "「好き」を、もっと身近に。", audience: "キャラクター・アーティスト・ライセンス関連企業" },
] as const;

const PARTNERSHIP_TYPES = [
  "共同商品開発",
  "OEM・オリジナル商品",
  "販売・流通提携",
  "サービス連携・共同事業",
  "実証実験",
] as const;

const PLANS = [
  { en: "COLLABORATION PLAN", title: "コラボプラン", description: "サービスの基本仕様は変更せず、商品の形態・ロゴ・色・デザインを変更するプランです。" },
  { en: "CUSTOM PLAN", title: "カスタムプラン", description: "用途に合わせて仕組みや機能を個別に設計するプランです。対応内容はご相談のうえ検討します。" },
] as const;

function ContactButton({ children }: { children: React.ReactNode }) {
  return (
    <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center justify-center gap-3 bg-moss px-7 py-4 text-sm leading-relaxed tracking-[0.08em] text-ivory transition-colors duration-500 hover:bg-deepmoss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss">
      {children}<span aria-hidden="true">→</span>
    </a>
  );
}

export const metadata = pageMetadata("collaboration");

export default function CollaborationPage() {
  return (
    <>
      <PageStructuredData page="collaboration" />

      <section className="overflow-hidden bg-ivory pb-10 pt-36 md:pb-16 md:pt-44" aria-labelledby="collaboration-heading">
        <div className="container-wide grid items-center gap-5 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-10 lg:gap-12">
          <div className="relative z-10">
            <p className={label}>COLLABORATION</p>
            <p className={`mt-4 ${label}`}>PARTNERS WE SEEK</p>
            <h1 id="collaboration-heading" className="mt-5 font-serif text-[clamp(26px,3vw,40px)] font-light leading-[1.65] tracking-tight">
              つながることで、<br />広がる可能性。
            </h1>
            <div className="body-jp mt-5 space-y-3 text-sm text-ink/75">
              <p>貴社の商品やサービスに、「つながるQR」という新しい機能を。</p>
              <p>共同商品開発から、販促企画、イベント、サービス連携まで。さまざまな企業・団体の皆さまと、新たな価値を生み出していきます。</p>
            </div>
            <div className="mt-7"><ContactButton>{CONTACT_LABEL}</ContactButton></div>
          </div>
          <div
            className="relative -mx-6 aspect-[9/4] w-[calc(100%+3rem)] md:-mx-10 md:w-[calc(100%+5rem)]"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, transparent, black 14%, black 82%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 12%, black 88%, transparent), linear-gradient(to bottom, transparent, black 14%, black 82%, transparent)",
              maskComposite: "intersect",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image src="/images/collaboration/hero.webp" alt="QRタグを付けたバッグとキーホルダーの協業商品イメージ" fill priority sizes="(min-width: 1280px) 670px, (min-width: 768px) 56vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16" aria-labelledby="partners-heading">
        <div className="container-wide">
          <h2 id="partners-heading" className={sectionHeading}>協業を募集する分野</h2>
          <div className="mt-6 grid gap-x-10 md:grid-cols-2">
            {PARTNERS.map((partner) => (
              <article key={partner.en} className="min-w-0 border-t border-ink/15 py-5">
                <p className={label}>{partner.en}</p>
                <h3 className="mt-2 font-serif text-xl font-light leading-relaxed">{partner.title}</h3>
                <p className="body-jp mt-2 text-sm text-ink/75">{partner.audience}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white py-14 md:py-20" aria-labelledby="product-ideas-heading">
        <div className="container-wide">
          <p className={label}>PRODUCT IDEAS</p>
          <h2 id="product-ideas-heading" className={sectionHeading}>さまざまな商品に、<span className="inline-block">つながる仕組みを。</span></h2>

          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <article key={product.no} className="min-w-0">
                <div className="relative aspect-[9/4] overflow-hidden bg-cream">
                  <Image src={`/images/collaboration/${product.image}.webp`} alt={product.alt} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 font-serif text-lg font-light leading-relaxed">{product.title}</h3>
                {product.description && <p className="body-jp mt-3 text-sm text-ink/75">{product.description}</p>}
              </article>
            ))}
          </div>
          <p className="mt-7 text-xs leading-relaxed text-ink/65">※写真は協業商品の提案例です。販売中の商品や導入実績を示すものではなく、写真内のQRコードはご利用いただけません。</p>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20" aria-labelledby="ways-to-partner-heading">
        <div className="container-wide">
          <p className={label}>WAYS TO PARTNER</p>
          <h2 id="ways-to-partner-heading" className={sectionHeading}>協業・事業連携の進め方</h2>
          <p className="body-jp mt-4 text-sm text-ink/75">「つながるQR」を取り入れることで、既存商品の付加価値向上や差別化を図れます。新商品の共同開発や、新たな顧客層との接点づくりもご相談いただけます。</p>
          <p className="body-jp mt-4 text-sm text-ink/75">商社・小売・自治体・プラットフォームなど、さまざまな企業・団体からのご相談を歓迎します。</p>
          <ul className="mt-6 grid gap-x-10 border-b border-ink/15 md:grid-cols-2">
            {PARTNERSHIP_TYPES.map((type) => (
              <li key={type} className="border-t border-ink/15 py-3 text-sm">{type}</li>
            ))}
          </ul>
          <h3 className="mt-10 font-serif text-2xl font-light leading-relaxed">ご要望に合わせた、<span className="inline-block">2つの協業プラン。</span></h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {PLANS.map((plan) => (
              <article key={plan.en} className="flex h-full flex-col border border-ink/10 bg-white/40 p-7 md:p-9">
                <p className="eyebrow">{plan.en}</p>
                <h4 className="mt-3 font-serif text-2xl font-light">{plan.title}</h4>
                <p className="body-jp mb-5 mt-5 text-sm text-ink/75">{plan.description}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-ink/65">※対応範囲・費用・数量・納期などは個別にご相談ください。</p>
        </div>
      </section>

      <NewmarketSupportPlacement placement="collaboration-support" />

      <section className="bg-cream py-14 md:py-20" aria-labelledby="collaboration-contact-heading">
        <div className="container-narrow text-center">
          <p className={label}>CONTACT</p>
          <h2 id="collaboration-contact-heading" className={sectionHeading}>協業についてのご相談</h2>
          <div className="body-jp mt-5 space-y-2 text-sm text-ink/75">
            <p>商品アイデアの段階から、協業についてご相談ください。</p>
          </div>
          <div className="mt-7"><ContactButton>{CONTACT_LABEL}</ContactButton></div>
        </div>
      </section>
    </>
  );
}
