export const OEM_PARTNER_RELEASE = {
  path: "/news/oem-partner-recruitment/",
  title: "株式会社QRing、OEM・共同商品開発パートナーの募集を開始",
  subtitle: "既存の商品に、電話番号を知らせずにつながる新たな価値を。",
  cat: "プレスリリース",
  imageAlt: "QRコードを活用したバッグチャーム、荷物タグ、ペット用迷子札の共同商品開発イメージ",
  seoTitle: "OEM・共同商品開発パートナー募集｜株式会社QRing",
  description: "株式会社QRingでは、つながるQRを活用したOEM・共同商品開発パートナーを募集しています。ノベルティ、雑貨、ペット用品、革小物などの企画・製造・販売事業者との協業をご相談いただけます。",
} as const;

type ApprovedRelease = {
  publishedOn: string;
  modifiedOn?: string;
  image: { url: string; width: number; height: number };
  introduction: readonly string[];
  background: readonly string[];
  partnership: readonly string[];
  outlook: readonly string[];
  representativeComment: readonly string[];
};

// Set only after final approval, with the actual publication date and verified image.
export function getApprovedOemPartnerRelease(): ApprovedRelease | null {
  return null;
}

export const OEM_PARTNER_PREVIEW = process.env.QRING_OEM_PARTNER_PREVIEW === "1";
