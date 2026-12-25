import Image from "next/image";
import Link from "next/link";
import ContactLink from "@/components/ContactLink";
import Reveal from "@/components/Reveal";

type BusinessCardData = {
  label: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  href?: string;
};

const BUSINESS_CARDS: BusinessCardData[] = [
  {
    label: "FOR MUNICIPALITIES",
    title: "自治体・地域の見守り",
    body: "認知症高齢者の見守りをはじめ、地域の安心を支える新たな連絡手段をご提案します。",
    image: "/images/business-pilot-project.webp",
    imageAlt: "地域課題についてテーブルを囲んで協議するイメージ",
    href: "/municipalities/",
  },
  {
    label: "COLLABORATION",
    title: "コラボ製品パートナー",
    body: "ブランドやメーカーとともに、つながるQRを活用した新しい製品を。",
    image: "/images/business-collaboration.webp",
    imageAlt: "ベージュのバッグや革小物、設計図を囲んで商品開発を検討する手元のイメージ",
    href: "/collaboration/",
  },
];

function BusinessCard({ card }: { card: BusinessCardData }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-ink/10 bg-white">
      <div className="relative aspect-video overflow-hidden bg-cream">
        <Image
          src={card.image}
          alt={card.imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1500ms] ease-out hover:scale-[1.025]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7 md:p-9 lg:p-10">
        <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-ink/60">
          {card.label}
        </p>
        <h3 className="mt-4 font-serif text-[26px] font-light leading-snug md:text-3xl">
          {card.title}
        </h3>
        <p className="body-jp mt-5 text-sm text-ink/70 md:max-w-md">{card.body}</p>
        {card.href ? (
          <Link href={card.href} className="link-underline mt-8 inline-flex min-h-11 items-center self-end text-sm text-ink/70 hover:text-moss focus-visible:text-moss focus-visible:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss">
            {card.href === "/municipalities/" ? "自治体向けの活用を見る →" : "製品コラボについて見る →"}
          </Link>
        ) : (
          <span
            className="mt-8 self-end text-xs tracking-[0.18em] text-ink/55"
            aria-label={`${card.title}の詳細ページは未設定です`}
          >
            詳しく見る →
          </span>
        )}
      </div>
    </article>
  );
}

export default function ForBusiness() {
  return (
    <section id="for-business" className="scroll-mt-24 bg-ivory py-16 md:py-24">
      <div className="container-wide">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow">
              FOR BUSINESS
            </p>
            <span className="mx-auto mt-5 block h-px w-9 bg-moss/55" aria-hidden="true" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mt-8 font-serif text-[clamp(34px,4vw,58px)] font-light leading-[1.3] tracking-tight">
              新しい安心を、<span className="text-moss">ともに</span>。
            </h2>
          </Reveal>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 md:mt-12 md:grid-cols-2 md:gap-10">
          {BUSINESS_CARDS.map((card, index) => (
            <Reveal key={card.label} delay={240 + index * 120} className="h-full">
              <BusinessCard card={card} />
            </Reveal>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-5xl border-t border-ink/15 pt-6 text-center">

          <h3 className="font-serif text-2xl font-light leading-relaxed md:text-3xl">まずは、お気軽にご相談ください。</h3>
          <p className="body-jp mx-auto mt-4 max-w-xl text-sm text-ink/70">導入が決まっていなくても大丈夫です。サービスの詳細や活用方法など、お気軽にご相談ください。</p>
          <div className="mt-6 grid gap-3 text-left md:grid-cols-3">
            <ContactLink placement="home-consultation-materials" className="flex min-h-12 items-center justify-between gap-3 rounded-sm border border-ink/15 bg-white p-4 text-sm text-deepmoss hover:border-moss">サービス資料が欲しい <span aria-hidden="true">→</span></ContactLink>
            <ContactLink placement="home-consultation-use" className="flex min-h-12 items-center justify-between gap-3 rounded-sm border border-ink/15 bg-white p-4 text-sm text-deepmoss hover:border-moss">活用方法・費用について相談したい <span aria-hidden="true">→</span></ContactLink>
            <ContactLink placement="home-consultation-partnership" className="flex min-h-12 items-center justify-between gap-3 rounded-sm border border-ink/15 bg-white p-4 text-sm text-deepmoss hover:border-moss">協業・商品開発について相談したい <span aria-hidden="true">→</span></ContactLink>
          </div>
        </div>
      </div>
    </section>
  );
}
