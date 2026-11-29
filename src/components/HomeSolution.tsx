import Reveal from "@/components/Reveal";
import Link from "next/link";

export default function HomeSolution() {
  return <section id="home-solution" className="bg-moss/5 py-12 md:py-24" aria-labelledby="home-solution-heading">
    <div className="container-narrow">
      <Reveal>
        <p className="eyebrow">SOLUTION</p>
        <h2 id="home-solution-heading" className="mt-5 font-serif text-[clamp(26px,3.5vw,44px)] font-light leading-[1.6]">電話番号を公開せずに連絡できる仕組み</h2>
        <p className="body-jp mt-6 max-w-2xl text-sm text-ink/70 md:text-base">プライバシー電話番号は、お互いの電話番号を相手に公開せずに、通話をつなぐための番号です。</p>
        <Link href="/service/#privacy-call" className="link-underline mt-4 inline-flex min-h-11 items-center py-2 text-sm leading-7 text-moss">電話番号を公開しない仕組みを見る</Link>
        <p className="body-jp mt-6 text-sm leading-7 text-ink/65">位置追跡や紛失防止の機能はありません。発見した方からの連絡を支えます。</p>
      </Reveal>
    </div>
  </section>;
}
