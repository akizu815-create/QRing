import type { Article } from "./types";

export const SERVICE_CTAS = {
  elderly: { href: "/use-cases/elderly/", label: "外出時のもしもに備える連絡方法を見る" },
  pets: { href: "/use-cases/pets/", label: "電話番号を公開しない迷子札について見る" },
  belongings: { href: "/use-cases/belongings/", label: "持ち物から連絡できる仕組みを見る" },
  privacy: { href: "/service/#privacy-call", label: "電話番号を公開せずに通話できる仕組みを見る" },
} as const;
export function articleCtaKind(article: Pick<Article, "category">) {
  switch (article.category) {
    case "elderly-dementia": case "family-care": return "elderly";
    case "pets": return "pets";
    case "lost-items": return "belongings";
    case "privacy-life": return "privacy";
    default: return "existing";
  }
}
/** December 2026 editorial selection: voluntary, article-specific links after the sources. */
const DECEMBER_SERVICE_CTAS: Readonly<Record<string, { kind: keyof typeof SERVICE_CTAS; label: string }>> = {
  "personal-data-leak-recovery": { kind: "privacy", label: "電話番号を公開せずに連絡できる仕組みを見る" },
  "dog-homing-senses": { kind: "pets", label: "万一迷子になったときの、発見後の連絡への備え" },
  "children-belongings-name-privacy": { kind: "belongings", label: "持ち物に電話番号を書かずに連絡先を備える方法" },
  "lost-property-return-in-japan": { kind: "belongings", label: "持ち物を見つけた方から連絡を受ける仕組み" },
  "children-lost-in-crowds": { kind: "privacy", label: "外出時に家族へ電話番号を公開せず連絡する仕組み" },
  "emergency-family-contact-away": { kind: "elderly", label: "救急対応とは別に、高齢の家族への発見後の連絡を備える方法" },
  "smart-tags-location-mechanism": { kind: "belongings", label: "位置追跡とは異なる、発見後の連絡手段を見る" },
  "qr-scanning-personal-information": { kind: "privacy", label: "電話番号を公開しないQRコードの通話の仕組み" },
  "phone-number-authentication-risks": { kind: "privacy", label: "日常の連絡で電話番号を公開しないという選択肢" },
  "convenience-and-privacy-choices": { kind: "privacy", label: "連絡先を公開せずに声でつながる仕組み" },
};
/** Existing authored footer guidance wins. Do not append a second sales CTA. */
export function additionalServiceCta(article: Article) {
  if (article.publicationPending || article.primaryAudience !== "personal" || article.cta !== "none" || article.relatedService || article.relatedLinks?.some((l) => /^\/(use-cases|service|municipalities|collaboration)\//.test(l.href))) return null;
  const selected = article.editionDate?.startsWith("2026-12-") && Object.prototype.hasOwnProperty.call(DECEMBER_SERVICE_CTAS, article.slug) ? DECEMBER_SERVICE_CTAS[article.slug] : undefined;
  if (selected) {
    const serviceHref = (href: string) => /^\/(use-cases|service|municipalities|collaboration)\//.test(href.replace(/^https:\/\/www\.qring\.jp/, ""));
    if (article.relatedLinks?.some(l => serviceHref(l.href)) || article.sections.some(s => s.blocks.some(b => b.type === "link" && serviceHref(b.href)))) return null;
    return { ...SERVICE_CTAS[selected.kind], label: selected.label, kind: selected.kind };
  }
  // Historical/technical trivia and emergency functions need no automatic commercial suggestion.
  if (["php-vulnerability-service-suspension", "hotel-inbound-communication", "personal-data-leak-recovery", "dog-homing-senses", "children-belongings-name-privacy", "community-connections-daily-life", "why-we-help-strangers", "older-adults-living-alone-statistics", "why-cybersecurity-is-difficult", "hospitality-travel-experience", "cats-small-hiding-spaces", "personal-data-after-account-closure", "community-support-center-consultation", "lost-property-return-in-japan", "qr-error-correction", "identity-document-images", "children-lost-in-crowds", "emergency-family-contact-away", "dogs-recognize-their-name", "age-friendly-community", "smart-tags-location-mechanism", "ai-personal-information-handling", "aging-and-social-relationships", "pets-fear-loud-noises", "hotel-guest-safety", "qr-scanning-personal-information", "loneliness-and-social-isolation", "winter-accidents-older-adults", "phone-number-authentication-risks", "losing-sight-in-crowds", "convenience-and-privacy-choices", "qr-code-inventor", "smartphone-emergency-sos", "dog-owner-voice", "cat-owner-memory", "pets-earthquake-prediction", "disaster-family-contact", "dementia-early-signs", "dementia-forgetfulness", "young-onset-dementia", "care-levels", "care-insurance-age", "senior-care-facility-types", "found-lost-dog", "child-lost-shopping-parent-response", "pet-microchip-registration-certificate", "dementia-sos-network-preregistration", "lost-pet-photo-poster", "missing-indoor-cat-first-response", "phone-lost-family-contact-backup", "found-lost-child-safe-help", "qr-code-print-size-margin", "senior-emergency-medical-information-kit", "pet-disaster-kit-checklist", "pet-evacuation-together", "missing-pet-shelter-search", "older-person-lost-approach", "dog-license-vaccine-tag-idtag", "found-cat-owner-contact", "child-school-route-help-points", "elderly-family-care-role-sharing", "umbrella-mixup-prevention", "emergency-call-describe-location", "pet-found-call-owner-check", "lost-property-inquiry-details"].includes(article.slug)) return null;
  const kind = articleCtaKind(article);
  return kind === "existing" ? null : { ...SERVICE_CTAS[kind], kind };
}
