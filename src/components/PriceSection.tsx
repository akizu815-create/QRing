import ContactLink from "@/components/ContactLink";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CONSUMER_SERVICE } from "@/config/consumerService";

export default function PriceSection() {
  return <section id="price" className="bg-cream py-16 md:py-24" aria-labelledby="home-price-heading">
    <div className="container-wide">
      <Reveal>
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">PRICE</p>
          <h2 id="home-price-heading" className="mt-8 font-serif text-[clamp(34px,4vw,58px)] font-light leading-[1.3] tracking-tight">備えるだけなら、<span className="whitespace-nowrap text-moss">月額0円。</span></h2>
          <div className="mt-10 grid grid-cols-2 border-y border-ink/10 md:mt-12">
            <div className="px-3 py-9 md:px-10 md:py-12">
              <p className="min-h-10 text-sm leading-relaxed text-ink/65">登録料・月額基本料</p>
              <p className="mt-4 font-serif text-[clamp(58px,8vw,104px)] font-light leading-none tracking-tight text-ink/60">0<span className="ml-1 text-[0.42em] text-ink">円</span></p>
            </div>
            <div className="border-l border-ink/10 px-3 py-9 md:px-10 md:py-12">
              <p className="min-h-10 text-sm leading-relaxed text-ink/65">通話が成立したとき</p>
              <p className="mt-5 whitespace-nowrap font-serif text-[clamp(38px,5.8vw,76px)] font-light leading-none tracking-tight">880<span className="ml-1 text-[0.38em]">円（税込）</span></p>
              <p className="mt-4 text-sm leading-6 text-ink/65">1回のご利用（1セッション）につき・後払い</p>
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-2xl space-y-3 text-left text-sm leading-7 text-ink/80">
            <p>サービス利用料は登録者が負担します。スキャンのみ・通話不成立・5秒未満の通話では発生しません。</p>
            <p>通常の通話料は発信者に、QRタグ・シールなどの商品代金は別途かかります。通話機能は日本国内限定です。</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link href="/price/" className="btn-primary normal-case tracking-[0.08em]">料金・セッションの条件を見る →</Link>
            <Link href="/faq/" className="link-underline inline-flex min-h-12 items-center text-sm text-ink/70">料金・お支払いのよくあるご質問 →</Link>
          </div>
          <div className="mx-auto mt-10 max-w-2xl border-t border-ink/15 pt-7" aria-labelledby="home-personal-contact">
            <h3 id="home-personal-contact" className="font-serif text-xl font-light leading-relaxed">ご利用開始について</h3>
            <p className="body-jp mt-4 text-sm text-ink/75">{CONSUMER_SERVICE.notice} 開始のお知らせは<Link href="/news/" className="link-underline text-moss">NEWS</Link>でご案内します。</p>
            <ContactLink placement="home-price-contact" className="link-underline mt-4 inline-flex min-h-12 items-center text-sm text-moss">利用について問い合わせる</ContactLink>
          </div>
        </div>
      </Reveal>
    </div>
  </section>;
}
