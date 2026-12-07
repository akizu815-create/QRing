import { MIMARU_PRESS_RELEASE } from "@/content/mimaruPressRelease";
import { OFFICIAL_NOTE_ANNOUNCEMENT } from "@/content/officialNote";
import { CONSUMER_SERVICE } from "@/config/consumerService";
import { SERVICE_DEFINITION } from "@/content/serviceDefinition";
import { SERVICE_MAINTENANCE_NOTICE } from "@/content/serviceMaintenance";
import heroStyles from "@/components/HomeHero.module.css";
import HomeColumns from "@/components/columns/HomeColumns";
import NewmarketSupportPlacement from "@/components/NewmarketSupportPlacement";
import { NEWMARKET_SUPPORT, isNewmarketSupportActive } from "@/content/newmarketSupport";
import { pageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/PageStructuredData";
import Link from "next/link";
import HeroVisual from "@/components/HeroVisual";
import HowItWorks from "@/components/HowItWorks";
import UseCases from "@/components/UseCases";
import HomeSolution from "@/components/HomeSolution";
import PriceSection from "@/components/PriceSection";
import ForBusiness from "@/components/ForBusiness";
import Reveal from "@/components/Reveal";

const NEWS = [
  {
    date: "2026.08.03",
    cat: "EVENT",
    title:
      "【開催報告】Women Leaders TIB Lounge",
  },
  {
    date: "2026.07.22",
    cat: "EVENT",
    title:
      "【イベント出展のお知らせ】フィガロジャポン Business with Attitude ピッチコンテスト2026にブース出展いたしました",
  },
  {
    date: "2026.05.31",
    cat: "NEWS",
    title: "コーポレートサイトをリニューアルいたしました",
  },
];

const HERO_CTA_LABEL = "サービスの仕組みを見る";
const HERO_FEATURES = ["専用アプリ不要", "高齢者・ペット・落とし物に"];

export const metadata = pageMetadata("home");

export default function Home() {
  const newsItems = [
    {
      ...OFFICIAL_NOTE_ANNOUNCEMENT,
      href: `/news/#news-${OFFICIAL_NOTE_ANNOUNCEMENT.date.replaceAll(".", "")}`,
    },
    {
      date: MIMARU_PRESS_RELEASE.publishedOn.replaceAll("-", "."),
      cat: MIMARU_PRESS_RELEASE.cat,
      title: MIMARU_PRESS_RELEASE.title,
      href: MIMARU_PRESS_RELEASE.path,
    },
    { ...SERVICE_MAINTENANCE_NOTICE, href: `/news/#news-${SERVICE_MAINTENANCE_NOTICE.date.replaceAll(".", "")}` },
    ...(isNewmarketSupportActive()
      ? [{ date: NEWMARKET_SUPPORT.publishedOn.replaceAll("-", "."), cat: "NEWS", title: NEWMARKET_SUPPORT.title, href: NEWMARKET_SUPPORT.path }, ...NEWS.slice(0, 1).map((item) => ({ ...item, href: `/news/#news-${item.date.replaceAll(".", "")}` }))]
      : NEWS.slice(0, 2).map((item) => ({ ...item, href: `/news/#news-${item.date.replaceAll(".", "")}` }))),
  ].slice(0, 3);
  return (
    <>
      <PageStructuredData page="home" />
      {/* HERO: background and copy share one stage; desktop and mobile styles are scoped separately. */}
      <section className="bg-ivory pt-20 md:pt-24" aria-labelledby="home-hero-title">
        <div className={`${heroStyles.heroStage} relative mx-auto grid w-full max-w-[1536px] grid-cols-1`}>
          <HeroVisual />
          <div className={`${heroStyles.heroCopy} contents`}>
            <div className={`${heroStyles.heroHeading} absolute inset-x-0 top-0 z-10 px-6 pt-3`}>
              <p className={`${heroStyles.heroBrand} text-[10px] leading-relaxed tracking-[0.08em] text-ink/65 md:text-sm`}>暮らしに、もしもの備えを。</p>
              <h1 id="home-hero-title" className={`${heroStyles.heroTitle} mt-2 font-serif text-[clamp(24px,6.7vw,30px)] font-light leading-[1.35] tracking-tight md:mt-4 md:text-[clamp(31px,3.3vw,52px)] md:leading-[1.4]`}>
                <span className="block whitespace-nowrap">番号を知らせず、</span>
                <span className="block md:whitespace-nowrap"><span className="inline-block">QRから</span><span className="inline-block text-moss">声でつながる。</span></span>
              </h1>
            </div>
            <div className={`${heroStyles.heroDetails} col-start-1 row-start-2 px-6 pb-7 pt-5`}>
              <p className={`${heroStyles.heroSubcopy} hidden mt-0 text-sm leading-[1.9] text-ink/80 md:block md:mt-5 md:text-[clamp(12px,1.12vw,17px)]`}>
                <span className="hidden md:inline">{SERVICE_DEFINITION}</span>
              </p>
              <ul data-home-hero-purpose className={`${heroStyles.heroFeatures} mt-4 hidden flex-wrap md:flex gap-x-4 gap-y-2 text-xs leading-relaxed text-deepmoss md:mt-5 md:text-sm`}>
                {HERO_FEATURES.map((feature) => <li className="hidden md:list-item" key={feature}>{feature}</li>)}
              </ul>
              <div className={`${heroStyles.heroActions} mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 md:mt-5`}>
                <Link href="/service/" className="btn-primary inline-flex min-h-12 !px-5 !py-3 !text-sm normal-case tracking-[0.06em]">{HERO_CTA_LABEL}<span aria-hidden="true">→</span></Link>
                <Link href="/#for-business" className="hidden min-h-12 items-center text-sm text-deepmoss underline md:inline-flex decoration-moss/35 underline-offset-4">自治体・法人の方へ →</Link>
              </div>
              <p data-mobile-consumer-notice className={`${heroStyles.heroNotice} mt-3 text-xs leading-6 text-ink/70 md:hidden`}>{CONSUMER_SERVICE.mobileHomeNotice}</p>
            </div>
          </div>

        </div>
      </section>

      <p className="hidden bg-ivory px-4 py-1 text-center md:block text-sm leading-7 text-ink/80">
        <Link href="/service/#privacy-call" className="inline-flex min-h-11 flex-wrap items-center justify-center underline decoration-ink/30 underline-offset-4 transition-colors hover:text-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss" aria-label="特許技術を活用した通話接続方式の仕組みを見る（特許第7460140号）">特許技術を活用<span className="hidden md:inline">した通話接続方式</span><span aria-hidden="true">｜</span><span className="whitespace-nowrap">特許第7460140号</span><span className="hidden md:inline">｜仕組みを見る</span></Link>
      </p>

      <UseCases />

      <HomeSolution />

      <HowItWorks />

      <PriceSection />

      <ForBusiness />

      <HomeColumns />

      <NewmarketSupportPlacement placement="home-support" />

      {/* NEWS */}
      <section className="py-16 md:py-24">
        <div className="container-wide grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow">NEWS</p>
              <h2 className="mt-6 font-serif text-3xl font-light leading-relaxed md:text-4xl">最新のお知らせ</h2>
            </Reveal>
            <Reveal delay={120}>
              <Link
                href="/news"
                className="mt-10 inline-block text-xs tracking-[0.3em] uppercase link-underline"
              >
                View all →
              </Link>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <ul>
              {newsItems.map((n, i) => (
                <Reveal as="li" key={n.title} delay={i * 80}>
                  <Link
                    href={n.href}
                    className="group grid grid-cols-12 gap-4 py-7 border-t border-ink/10 last:border-b items-baseline"
                  >
                    <span className="col-span-3 font-serif text-sm text-ink/65">
                      {n.date}
                    </span>
                    <span className={`md:col-span-2 text-[10px] tracking-[0.3em] uppercase text-ink/65 ${n.href === MIMARU_PRESS_RELEASE.path ? "col-span-4 whitespace-nowrap" : "col-span-3"}`}>
                      {n.cat}
                    </span>
                    <span className="col-span-12 md:col-span-7 text-sm md:text-base text-ink group-hover:text-moss transition-colors duration-300">
                      {n.title}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
