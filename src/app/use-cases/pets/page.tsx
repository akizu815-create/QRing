import UseCaseFaq from "@/components/UseCaseFaq";
import { petsSearchQuestions } from "@/content/useCaseFaqs";
import RelatedServiceColumns from "@/components/columns/RelatedServiceColumns";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/PageStructuredData";
import PetSurveyLink from "@/components/PetSurveyLink";

export const metadata = {
  ...pageMetadata("pets"),
  title: { absolute: "犬・猫のQRコード迷子札｜電話番号を書かない迷子対策｜つながるQR" },
};

const linkClass = "link-underline inline-block text-sm leading-7 tracking-[0.08em] text-moss transition-colors duration-300 hover:text-ink";
const headingClass = "font-serif text-[clamp(26px,3vw,40px)] font-light leading-[1.6]";
const eyebrowClass = "eyebrow";
const steps = [
  { title: "QRコードをスキャン", image: "/images/how-it-works-step-02.png", alt: "QRタグをスマートフォンでスキャンする操作のイメージ" },
  { title: "電話をかける", image: "/images/how-to-app-screen.webp", alt: "「電話をかける」ボタンがあるつながるQRの案内画面" },
  { title: "飼い主へつながる", image: "/images/how-it-works-step-03.png", alt: "電話番号を相手に公開せず通話するイメージ" },
];

export default function PetsPage() {
  return (
    <>
      <PageStructuredData page="pets" />
      <section className="overflow-hidden bg-ivory pb-10 pt-32 md:pb-14 md:pt-40" aria-labelledby="pets-heading">
        <div className="container-wide grid items-center gap-4 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-5">
          <div className="relative z-10">
            <p className={eyebrowClass}>PET CARE</p>
            <h1 id="pets-heading" className="mt-5 font-serif text-[clamp(30px,3.2vw,46px)] font-light leading-[1.6] tracking-tight">
              大切な家族の迷子に、<br /><span className="text-moss">声でつながる</span>備えを。
            </h1>
            <div className="body-jp mt-6 max-w-xl space-y-3 text-sm text-ink/75 md:text-base">

              <p>つながるQRは、お互いの電話番号を公開せず、声でつながる連絡手段です。</p>
            </div>
          </div>
          <figure className="-mx-6 md:-mx-8">
            <div className="relative aspect-[4/3] md:aspect-[6/5]" style={{ maskImage: "linear-gradient(to right, transparent, black 9%, black 90%, transparent), linear-gradient(to bottom, transparent, black 10%, black 88%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, black 9%, black 90%, transparent), linear-gradient(to bottom, transparent, black 10%, black 88%, transparent)", maskComposite: "intersect", WebkitMaskComposite: "source-in" }}>
              <Image src="/images/pets/hero.webp" alt="木漏れ日の中で、QRタグを付けた犬に寄り添う女性のイメージ" fill priority sizes="(min-width: 1280px) 660px, (min-width: 768px) 55vw, 100vw" className="object-cover object-[23%_50%]" />
            </div>
            <figcaption className="px-6 text-right text-[10px] leading-relaxed text-ink/55 md:px-8">※写真はイメージです。写真内のQRコードはご利用いただけません。</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-cream/40 py-14 md:py-20" aria-labelledby="concerns-heading">
        <div className="container-narrow">
          <p className={eyebrowClass}>CONCERNS</p>
          <h2 id="concerns-heading" className={`${headingClass} mt-4`}>迷子札に、<span className="inline-block">電話番号を書きたくない。</span></h2>
          <div className="body-jp mt-6 max-w-3xl space-y-3 text-sm text-ink/75 md:text-base">
            <p>首輪などにQRコードを付け、電話番号を記載せずに発見後の連絡に備えます。</p>

          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-20" aria-labelledby="pet-identification-heading">
        <div className="container-narrow">
          <h2 id="pet-identification-heading" className="font-serif text-[clamp(26px,3vw,40px)] font-light leading-[1.6]">迷子札が、飼い主につながる手がかりに。</h2>
          <div className="mt-6 border-y border-sand py-5 md:py-7">
            <h3 className="text-xl font-semibold leading-relaxed text-ink md:text-2xl"><span className="inline-block">飼い主不明の犬・猫</span><br />年間引取り数</h3>
            <p className="mt-1 text-xs text-ink/75 md:text-sm">全国の自治体・令和6年度</p>
            <p className="mt-3 text-4xl font-light tabular-nums text-moss md:text-5xl">28,872<span className="ml-1 text-base">頭</span></p>
            <p className="mt-2 text-sm text-ink/75">犬 15,184頭 ／ 猫 13,688匹</p>
            <p className="mt-3 text-xs leading-7 text-ink/75">対象期間：2024年4月1日〜2025年3月31日。野良猫等も含まれ、全国の迷子ペットの発生総数ではありません。</p>
            <p className="mt-1 text-xs leading-7 text-ink/75">出典：<a href="https://www.env.go.jp/nature/dobutsu/aigo/2_data/statistics/dog-cat.html" className="underline underline-offset-4 text-moss">環境省「犬・猫の引取り及び処分の状況」</a></p>
          </div>
          <h3 className="mt-9 text-xl font-semibold leading-relaxed text-ink md:text-2xl">震災時の保護犬の<span className="inline-block">飼い主判明率</span></h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">東日本大震災時、10県市の動物救護施設に飼い主不明で保護され、首輪・迷子札等の装着が確認された犬を比較。</p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 text-base font-medium text-ink">比較対象の保護犬 <span className="text-2xl font-medium tabular-nums text-moss md:text-3xl">689<span className="ml-1 text-sm">頭</span></span></p>
          <dl className="mt-4 grid grid-cols-2 gap-2 sm:gap-4">
            <div className="min-w-0 border border-sand bg-cream/40 p-3 sm:p-5 md:p-6">
              <dt className="flex min-h-[3.5rem] md:min-h-[4.5rem] flex-col justify-center text-[17px] font-semibold leading-snug text-moss sm:text-xl md:text-2xl"><span>迷子札など</span><span>あり</span></dt>
              <dd className="mt-3 text-xs leading-5 text-ink/75 md:text-sm">装着していた犬<span className="block text-2xl font-medium tabular-nums text-ink">85<span className="ml-1 text-xs">頭</span></span></dd>
              <dd className="mt-4 border-t border-sand pt-3 text-xs font-medium text-ink/75 md:text-sm">飼い主判明率<span className="mt-1 block text-[32px] font-light leading-none tabular-nums text-moss sm:text-4xl md:text-5xl">100%</span></dd>
              <dd className="mt-3 h-2 w-full bg-sand" aria-hidden="true"><span className="block h-full w-full bg-moss"></span></dd>
              <dd className="mt-3 text-xs leading-5 text-ink/75 md:text-sm">飼い主が判明<span className="block text-base font-medium tabular-nums text-ink md:text-lg">85頭（全頭）</span></dd>
            </div>
            <div className="min-w-0 border border-sand p-3 sm:p-5 md:p-6">
              <dt className="flex min-h-[3.5rem] md:min-h-[4.5rem] flex-col justify-center text-[17px] font-semibold leading-snug text-ink sm:text-xl md:text-2xl"><span>首輪のみ</span><span className="text-xs font-normal leading-snug text-ink/75 md:text-sm">（迷子札なし）</span></dt>
              <dd className="mt-3 text-xs leading-5 text-ink/75 md:text-sm">装着していた犬<span className="block text-2xl font-medium tabular-nums text-ink">604<span className="ml-1 text-xs">頭</span></span></dd>
              <dd className="mt-4 border-t border-sand pt-3 text-xs font-medium text-ink/75 md:text-sm">飼い主判明率<span className="mt-1 block text-[32px] font-light leading-none tabular-nums text-ink sm:text-4xl md:text-5xl">14%</span></dd>
              <dd className="mt-3 h-2 w-full bg-sand" aria-hidden="true"><span className="block h-full w-[14%] bg-ink/50"></span></dd>
              <dd className="mt-3 text-xs leading-5 text-ink/75 md:text-sm">飼い主が判明<span className="block text-base font-medium tabular-nums text-ink md:text-lg">85頭</span></dd>
            </div>
          </dl>
          <p className="mt-4 text-xs leading-7 text-ink/75">「迷子札などあり」の85頭は、迷子札4頭と鑑札・狂犬病予防注射済票81頭の合計です。迷子札単独は4頭の小規模な調査です。</p>
          <p className="mt-1 text-xs leading-7 text-ink/75">調査対象は自治体が装着を把握していた犬のみです。これは震災時の飼い主判明率であり、一般的な再会率やつながるQRの効果を示すものではありません。</p>
          <p className="mt-1 text-xs leading-7 text-ink/75">出典：<a href="https://www.env.go.jp/nature/dobutsu/aigo/2_data/pamph/h2508c/01.pdf#page=26" className="underline underline-offset-4 text-moss">環境省「東日本大震災における被災動物対応記録集」26ページ・表39</a>（<a href="https://www.env.go.jp/nature/dobutsu/aigo/2_data/pamph/h2508c.html" className="underline underline-offset-4 text-moss">2022年7月12日訂正版</a>）</p>
          <p className="body-jp mt-6 max-w-3xl text-sm text-ink/75 md:text-base">首輪に、飼い主へ連絡できる手段を備えておくことが大切です。つながるQRなら、発見した方がQRコードをスキャンし、プライバシー電話番号を通じて飼い主に電話をかけられます。</p>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="solution-heading">
        <div className="container-wide">
          <p className={eyebrowClass}>SOLUTION</p>
          <h2 id="solution-heading" className={`${headingClass} mt-4`}>QRコードから、<span className="inline-block">声でつながる。</span></h2>

          <ol className="mt-10 grid gap-9 md:grid-cols-3 md:gap-10">
            {steps.map((step, index) => (
              <li key={step.title} className="relative min-w-0">
                <div className="relative mx-auto h-44 w-full max-w-sm md:h-48">
                  <Image src={step.image} alt={step.alt} fill sizes="(min-width: 1280px) 350px, (min-width: 768px) 28vw, 85vw" className="object-contain" />
                </div>
                {index < 2 && <span className="absolute -right-7 top-20 hidden text-2xl font-light text-moss/60 md:block" aria-hidden="true">›</span>}
                <h3 className="mt-5 font-serif text-xl font-light leading-relaxed"><span className="mr-3 text-sm text-moss">0{index + 1}</span>{step.title}</h3>
              </li>
            ))}
          </ol>
          <p className="mt-7 text-[11px] leading-relaxed text-ink/65">※図解・画面は操作のイメージです。図解内のQRコードはご利用いただけません。</p>
          <p className="body-jp mt-5 text-sm text-ink/75">専用アプリや、発見者による電話番号の手入力は不要です。</p>
          <Link href="/service/" className={`${linkClass} mt-5`}>サービスの仕組みを見る →</Link>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20" aria-labelledby="preparation-heading">
        <div className="container-narrow">
          <p className={eyebrowClass}>PREPARATION</p>
          <h2 id="preparation-heading" className={`${headingClass} mt-4`}>マイクロチップとは、<span className="inline-block">役割が異なります。</span></h2>
          <div className="body-jp mt-6 max-w-3xl space-y-3 text-sm text-ink/75 md:text-base">
            <p>マイクロチップは個体識別、QR迷子札は発見後の連絡を支えます。役割に合わせて併用できます。</p>

          </div>
          <p className="body-jp mt-6 text-xs text-ink/65">つながるQRは、法令上必要な所有者明示やマイクロチップに関する手続き・義務を代替するものではありません。</p>
          <p className="body-jp mt-3 text-xs text-ink/65">参考：<a href="https://www.env.go.jp/nature/dobutsu/aigo/shuyo/how.html" className="link-underline text-moss">環境省「迷子にさせないために」</a></p>
        </div>
      </section>

      <section className="bg-moss/5 py-10 md:py-14" aria-labelledby="pet-survey-heading" data-pet-survey>
        <div className="container-narrow">
          <h2 id="pet-survey-heading" className="font-serif text-2xl font-light leading-relaxed md:text-3xl">ペットとの暮らしに、もっと安心を。</h2>
          <p className="body-jp mt-5 max-w-3xl text-sm text-ink/75">ペット向け商品の形やデザイン、使いやすさについて、ご意見を募集しています。</p>
          <PetSurveyLink placement="pets" className="mt-6 inline-flex min-h-11 items-center justify-center border border-moss/40 px-6 py-3 text-sm text-moss transition-colors hover:bg-moss/10">アンケートに回答する</PetSurveyLink>
          <p className="mt-4 text-xs leading-7 text-ink/65">ご回答は商品づくりの参考にさせていただきます。</p>
          <p className="mt-1 text-xs leading-7 text-ink/65">ご回答は任意です。</p>
        </div>
      </section>

      <UseCaseFaq id="pets-search-questions" title="QR迷子札を選ぶ前に知りたいこと" questions={petsSearchQuestions} />

      <section className="py-16 text-center md:py-24" aria-labelledby="closing-heading">
        <div className="container-narrow">
          <p className={eyebrowClass}>CLOSING</p>
          <h2 id="closing-heading" className={`${headingClass} mt-4`}>ご利用開始について</h2>
          <p className="body-jp mx-auto mt-6 max-w-xl text-sm text-ink/75 md:text-base">一般向けの『つながるQR』は、正式リリースに向けて準備中です。</p>
          <Link href="/news/" className="mt-7 inline-flex items-center gap-4 bg-moss px-7 py-4 text-sm text-ivory transition-colors duration-300 hover:bg-deepmoss">最新のお知らせを見る<span aria-hidden="true">→</span></Link>
          <p className="mt-5"><Link href="/price/" className={linkClass}>料金について →</Link></p>
        </div>
      </section>
      <RelatedServiceColumns serviceHref="/use-cases/pets/" id="pets-columns" />
    </>
  );
}
