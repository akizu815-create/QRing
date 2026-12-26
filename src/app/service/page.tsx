import ContactLink from "@/components/ContactLink";
import { SERVICE_DEFINITION } from "@/content/serviceDefinition";
import RelatedServiceColumns from "@/components/columns/RelatedServiceColumns";
import NewmarketSupportPlacement from "@/components/NewmarketSupportPlacement";
import { pageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/PageStructuredData";
import { CONSUMER_SERVICE } from "@/config/consumerService";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import HowToUse from "@/components/HowToUse";

export const metadata = {
  ...pageMetadata("service"),
  title: { absolute: "電話番号を公開しないQRコード｜アプリ不要で通話できるつながるQR" },
};

export default function ServicePage() {
  return (
    <>
      <PageStructuredData page="service" />
      <PageHeader
        eyebrow="SERVICE"
        en="SERVICE"
        heading="つながるQRについて"
      />

      <section className="py-16 md:py-24" aria-labelledby="service-definition-title">
        <div className="container-wide grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="service-definition-title" className="font-serif text-2xl font-light leading-relaxed md:text-3xl">つながるQRとは？</h2>
            <p className="body-jp mt-5 text-sm text-ink/80 md:text-base">{SERVICE_DEFINITION}</p>
            <p className="body-jp mt-4 text-sm text-ink/75">高齢者や子どもの外出時の連絡、ペットの迷子対策、落とし物への備えに活用できます。</p>
            <p className="body-jp mt-4 text-sm text-ink/65">事前登録と、発見した方の操作・登録先の応答が必要です。通話は日本国内のみ対応します。</p>
            <p id="use-cases" className="mt-6 scroll-mt-28"><Link href="/#use-cases" className="link-underline inline-flex min-h-11 items-center text-sm text-moss">活用シーンはHOMEで見る →</Link></p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/images/service-hero-lost-bag.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <HowToUse />
      {/* PRIVACY CALL */}
      <section id="privacy-call" className="border-y border-ink/10 bg-ivory py-24 md:py-40">
        <div className="container-wide">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="eyebrow">
                Privacy Call
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-7 font-serif text-3xl font-light leading-[1.4] md:text-5xl">
                電話番号を公開しない仕組み
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <div className="body-jp mx-auto mt-7 max-w-3xl space-y-3 text-sm text-ink/70 md:text-base">
                <p>プライバシー電話番号を介して通話を接続し、お互いの本来の電話番号を相手に表示しません。</p>
                <p>位置追跡や行方不明の自動検知を行う機能はありません。</p>
                <p>特許第7460140号を活用した通話接続方式です。</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={240}>
            <div className="relative mx-auto mt-14 aspect-[1916/823] w-full max-w-6xl md:mt-20">
              <Image
                src="/images/call-connection.webp"
                alt="登録者と発見者をプライバシー電話番号でつなぐ仕組み"
                fill
                sizes="(min-width: 1280px) 1152px, 100vw"
                className="object-contain"
              />
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mx-auto mt-12 grid max-w-6xl border-y border-ink/15 md:mt-16 md:grid-cols-2">
              <div className="py-8 text-center md:px-8 md:py-10">
                <p className="text-base font-semibold tracking-[0.22em] text-ink/60">01</p>
                <p className="mt-3 font-sans text-[38px] font-medium leading-tight tracking-tight text-ink">
                  <span>3</span>分
                </p>
                <p className="mt-4 text-[15px] font-medium leading-7 text-ink/80">
                  1回の通話は最大3分
                </p>
              </div>
              <div className="border-t border-ink/15 py-8 text-center md:border-l md:border-t-0 md:px-8 md:py-10">
                <p className="text-base font-semibold tracking-[0.22em] text-ink/60">02</p>
                <p className="mt-3 font-sans text-[38px] font-medium leading-tight tracking-tight text-ink">
                  <span>1</span>時間
                </p>
                <p className="mt-4 text-[15px] font-medium leading-7 text-ink/80">
                  再通話・折り返しが可能な時間
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="body-jp mx-auto mt-10 max-w-4xl space-y-3 text-sm text-ink/65">
              <p>
                スキャンから1時間以内は、同じ登録者と発見者の組み合わせで再通話・折り返しができます。
              </p>
              <p>
                着信には03-6555-8100〜03-6555-8199の電話番号を使用します。登録者の方は、この番号帯から着信する場合があることを事前にご確認ください。
              </p>
              <p><Link href="/price/#session-title" className="link-underline text-ink/75 transition-colors hover:text-moss">1回のご利用・料金について詳しく見る →</Link></p>
              <p><Link href="/use-cases/elderly/#elderly-qr-faq" className="link-underline text-ink/70 transition-colors hover:text-moss">電話番号を公開しない高齢者の見守り連絡 →</Link></p>
              <p><Link href="/faq/" className="link-underline text-ink/70 transition-colors hover:text-moss">通話・登録についてのよくあるご質問 →</Link></p>
            </div>
          </Reveal>
        </div>
      </section>

      <NewmarketSupportPlacement placement="service-support" />

      {/* CTA */}
      <section className="py-24 md:py-32 bg-ink text-ivory">
        <div className="container-narrow text-center">
          <p className="text-[11px] font-medium tracking-[0.38em] text-softgold">
            Get Started
          </p>
          <h2 className="display mt-7 text-3xl md:text-5xl">
            ご利用開始について
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-loose text-ivory/70 md:text-base">
            {CONSUMER_SERVICE.notice}
          </p>
          <div className="mt-12 flex flex-col items-center gap-7">
            <Link
              href={CONSUMER_SERVICE.cta.href}
              className="inline-flex items-center justify-center bg-moss px-10 py-5 text-sm tracking-[0.16em] text-ivory transition-colors duration-500 hover:bg-moss/80"
            >
              {CONSUMER_SERVICE.cta.label}
            </Link>
            <ContactLink
              placement="service-contact"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm tracking-[0.12em] text-ivory/65 transition-colors duration-300 hover:text-ivory"
            >
              法人・自治体の方はこちら →
            </ContactLink>
          </div>
        </div>
      </section>
      <RelatedServiceColumns serviceHref="/service/" id="service-columns" />
    </>
  );
}
