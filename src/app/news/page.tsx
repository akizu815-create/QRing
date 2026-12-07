import { OFFICIAL_NOTE_ANNOUNCEMENT } from "@/content/officialNote";
import { OEM_PARTNER_RELEASE, OEM_PARTNER_IMAGE, OEM_PARTNER_PREVIEW, getApprovedOemPartnerRelease } from "@/content/oemPartnerRelease";
import { MIMARU_PRESS_RELEASE } from "@/content/mimaruPressRelease";
import { SERVICE_MAINTENANCE_NOTICE } from "@/content/serviceMaintenance";
import Link from "next/link";
import { NEWMARKET_SUPPORT, isNewmarketSupportActive } from "@/content/newmarketSupport";
import { pageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/PageStructuredData";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import NewsHashTarget from "@/components/NewsHashTarget";


type NewsImage = { url: string; alt?: string; credit?: string; fit?: "contain" };

type NewsItem = {
  date: string;
  cat: string;
  title: string;
  body?: string;
  path?: string;
  subtitle?: string;
  image?: NewsImage;
  link?: { label: string; url: string };
  images?: string[];
};

const NEWS: NewsItem[] = [
  {
    ...OFFICIAL_NOTE_ANNOUNCEMENT,
    image: { url: "/images/news/official-note.webp", alt: "note", fit: "contain" },
  },
  SERVICE_MAINTENANCE_NOTICE,
  {
    date: "2026.09.26",
    cat: "MEDIA",
    title: "「フィガロジャポン」に「つながるQR」が掲載されました",
    body: "2026年9月26日公開の『フィガロジャポン』Web版（madame FIGARO.jp）にて、株式会社QRingの「つながるQR」が紹介されました。\n\nTokyo Innovation Base（TIB）で開催されたBWAピッチコンテスト2026に関連する記事の中で、TIB SHOP出展者の一社としてご紹介いただきました。\n\n記事では、落とし物や高齢者の見守りなど、さまざまな場面で発見者と登録先を電話でつなぐ「つながるQR」の仕組みが紹介されています。\n\n掲載媒体：madame FIGARO.jp\n掲載日：2026年9月26日\n掲載記事：「頭髪に関する悩みを、AIシステムで解決する。【TIB SHOP】」",
    link: {
      label: "掲載記事を読む（madame FIGARO.jp）",
      url: "https://madamefigaro.jp/society-business/260926-bwa-tib-shop-viewbe/",
    },
  },
  {
    date: "2026.08.03",
    cat: "EVENT",
    title: "【開催報告】Women Leaders TIB Lounge",
    body: "2026年8月3日（月）、Tokyo Innovation Base（TIB）にて「Women Leaders TIB Lounge」が開催され、Lead Sisterとして参加いたしました。\n\n起業に至った経緯や「つながるQR」に込めた思い、今後の展望などについて、参加者のみなさまと和やかにお話しさせていただきました。\n\nご参加いただいたみなさま、誠にありがとうございました。",
    link: {
      label: "Women Leaders TIB Lounge",
      url: "https://peatix.com/event/5084611",
    },
    images: ["/images/S__349110274.jpg"],
  },
  {
    date: "2026.07.22",
    cat: "EVENT",
    title: "【イベント出展のお知らせ】フィガロジャポン Business with Attitude ピッチコンテスト2026にブース出展いたしました",
    body: "2026年7月22日（水）、Tokyo Innovation Base（TIB）にて開催された「フィガロジャポン Business with Attitude（BWA）ピッチコンテスト2026」に、ブース出展企業として参加いたしました。\n\n本イベントは、カルチュア・コンビニエンス・クラブ株式会社（CCC）運営「TIB SHOP」の連携企画として開催され、当日は電話番号を明かさずに安心・安全なやり取りができる「つながるQR」をご紹介いたしました。\n\n今後も様々な場を通じて「つながるQR」を発信してまいります。",
    link: {
      label: "CCC運営の「TIB SHOP」、「フィガロジャポン Business with Attitude（BWA）ピッチコンテスト2026」に連携参画",
      url: "https://prtimes.jp/main/html/rd/p/000001676.000018760.html",
    },
    images: ["/images/S__347521038.jpg", "/images/S__349126659.jpg"],
  },
  {
    date: "2026.05.31",
    cat: "NEWS",
    title: "コーポレートサイトをリニューアルいたしました",
    body: "ブランドコンセプトに合わせて、コーポレートサイト全体のデザインを一新しました。",
  },
  {
    date: "2026.05.12",
    cat: "NEWS",
    title: "TIB SHOP期間限定出店のお知らせ",
    body: "2026年6月5日（金）から8月4日（火）までの期間、TIB SHOPへ期間限定で出店いたします。\n\n本出店は、5月12日（火）に開催された「第24回TIB PITCH（SHOPコース）」での審査を経て、採択企業として選出されたことに伴うものです。ピッチコンテスト当日の様子や採択結果については、主催者の公式記事をご参照ください。\n\n【出店期間】2026年6月5日（金）〜 8月4日（火）\n\n皆様のお越しを心よりお待ちしております。",
    link: {
      label: "第24回TIB PITCH（SHOPコース）開催報告 | Tokyo Innovation Base",
      url: "https://tib.metro.tokyo.lg.jp/posts/tibpitch024_3",
    },
    images: ["/images/S__349126658.jpg"],
  },
  {
    date: "2026.04.14",
    cat: "EVENT",
    title:
      "【出展告知】Start up JAPAN EXPO 2026に出展いたします（4/15-16 幕張メッセ）",
    image: {
      url: "/images/news/startup-japan-expo-2026.webp",
      alt: "Startup JAPAN EXPO 2026。4月15日・16日、幕張メッセで開催",
      fit: "contain",
    },
    body: "株式会社QRingは、「日本最大級のスタートアップ展示会」に参加いたします。会場では、電話番号を非開示にしたまま音声通話が可能な『つながるQR』のデモを実施する予定です。\n\n【開催日時】2026年4月15日（水）〜16日（木）10:00〜17:00\n【会場】幕張メッセ国際展示場7・8ホール\n【小間番号】16-31\n【主催】Eight（Sansan株式会社）\n\nご来場は事前登録制となっております。下記よりお申し込みください。",
    link: {
      label: "参加申込はこちら →",
      url: "https://eight-event.8card.net/lp/startup-japan/2026/?code=sj_sp_pk&utm_source=sp",
    },
  },
];

export const metadata = pageMetadata("news");

function NewsCard({ item, featured }: { item: NewsItem; featured: boolean }) {
  const image = item.image ?? (item.images?.[0] ? { url: item.images[0] } : undefined);
  const date = item.date && item.date.replaceAll(".", "-");
  const layout = featured
    ? "grid gap-5 py-7 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-10 md:py-10"
    : "grid grid-cols-[36%_minmax(0,1fr)] items-start gap-4 py-5 sm:grid-cols-1 sm:gap-4 sm:py-6";
  const card = (
    <>
      <div>
        <div className={featured ? "relative aspect-video overflow-hidden" : "relative aspect-[4/3] overflow-hidden"}>
          {image ? (
            <Image
              src={image.url}
              alt={image.alt ?? ""}
              fill
              priority={featured}
              sizes={featured ? "(min-width: 1024px) 480px, (min-width: 768px) 49vw, 100vw" : "(min-width: 1024px) 285px, (min-width: 640px) 45vw, 33vw"}
              className={featured || image.fit === "contain" ? "object-contain" : "object-cover"}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-cream">
              <div className="relative h-full w-2/5">
                <Image src="/images/logo-black.svg" alt="" fill sizes="40vw" className="object-contain" />
              </div>
            </div>
          )}
        </div>
        {image?.credit && <p className="mt-1 text-[10px] leading-relaxed text-ink/65">{image.credit}</p>}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-ink/65">
          {date ? <time dateTime={date} className="font-serif text-sm">{item.date}</time> : <span className="text-xs">公開前プレビュー</span>}
          <span className="text-[10px] tracking-[0.15em]">{item.cat}</span>
        </div>
        <h2 className={`mt-2 break-words font-serif leading-relaxed transition-colors group-hover:text-moss group-focus-visible:text-moss ${featured ? "text-xl md:text-3xl" : "text-base md:text-lg"}`}>{item.title}</h2>
        {featured && item.subtitle && <p className="body-jp mt-3 text-sm md:text-base">{item.subtitle}</p>}
        {!item.path && <span aria-hidden="true" className="mt-1 inline-block text-moss transition-transform group-open:rotate-45">+</span>}
      </div>
    </>
  );

  return (
    <li className={`min-w-0 border-t border-ink/10 ${featured ? "sm:col-span-2 lg:col-span-3" : ""}`}>
      {item.path ? (
        <Link href={item.path} className={`group ${layout} focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss`}>
          {card}
        </Link>
      ) : (
        <details id={`news-${item.date.replaceAll(".", "")}`} className="group scroll-mt-28">
          <summary className={`cursor-pointer list-none ${layout} [&::-webkit-details-marker]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-moss`}>
            {card}
          </summary>
          <div className="pb-6">
            <p className="body-jp whitespace-pre-line text-sm md:text-base">{item.body}</p>
            {item.images?.map((src, index) => (
              <div key={src} className="relative mt-6 aspect-[4/3] max-w-lg overflow-hidden">
                <Image src={src} alt={`${item.title} ${index + 1}`} fill sizes="(min-width: 1024px) 285px, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
            ))}
            {item.link && (
              <a href={item.link.url} target="_blank" rel="noopener noreferrer" className="link-underline mt-4 inline-block text-sm text-moss">
                {item.link.label} →
              </a>
            )}
          </div>
        </details>
      )}
    </li>
  );
}

export default function NewsPage() {
  const oem = getApprovedOemPartnerRelease();
  const items: NewsItem[] = [
    ...NEWS,
    {
      ...MIMARU_PRESS_RELEASE,
      date: MIMARU_PRESS_RELEASE.publishedOn.replaceAll("-", "."),
      image: { ...MIMARU_PRESS_RELEASE.hotelImage, credit: MIMARU_PRESS_RELEASE.photoCredit },
    },
  ];

  if (oem || OEM_PARTNER_PREVIEW) {
    items.push({
      ...OEM_PARTNER_RELEASE,
      date: oem?.publishedOn.replaceAll("-", ".") ?? "",
      image: { ...OEM_PARTNER_IMAGE, alt: OEM_PARTNER_RELEASE.imageAlt },
    });
  }
  if (isNewmarketSupportActive()) {
    items.push({
      ...NEWMARKET_SUPPORT,
      date: NEWMARKET_SUPPORT.publishedOn.replaceAll("-", "."),
      cat: "NEWS",
    });
  }
  items.sort((a, b) => (b.date || "9999").localeCompare(a.date || "9999"));

  return (
    <>
      <PageStructuredData page="news" />
      <NewsHashTarget />
      <PageHeader eyebrow="NEWS" en="NEWS & UPDATES" jp="お知らせ・更新情報" />
      <section className="py-24 md:py-32">
        <div className="container-wide max-w-5xl">
          <ul className="grid border-b border-ink/10 sm:grid-cols-2 sm:gap-x-7 lg:grid-cols-3">
            {items.map((item, index) => (
              <NewsCard key={item.path ?? item.title} item={item} featured={index === 0} />
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
