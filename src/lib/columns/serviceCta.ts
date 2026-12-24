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
/** Existing authored footer guidance wins. Do not append a second sales CTA. */
export function additionalServiceCta(article: Article) {
  if (article.publicationPending || article.primaryAudience !== "personal" || article.cta !== "none" || article.relatedService || article.relatedLinks?.some((l) => /^\/(use-cases|service|municipalities|collaboration)\//.test(l.href))) return null;
  // Historical/technical trivia and emergency functions need no automatic commercial suggestion.
  if (["php-vulnerability-service-suspension", "hotel-inbound-communication", "personal-data-leak-recovery", "dog-homing-senses", "children-belongings-name-privacy", "community-connections-daily-life", "why-we-help-strangers", "older-adults-living-alone-statistics", "why-cybersecurity-is-difficult", "hospitality-travel-experience", "cats-small-hiding-spaces", "personal-data-after-account-closure", "community-support-center-consultation", "lost-property-return-in-japan", "qr-error-correction", "identity-document-images", "children-lost-in-crowds", "emergency-family-contact-away", "dogs-recognize-their-name", "age-friendly-community", "smart-tags-location-mechanism", "ai-personal-information-handling", "aging-and-social-relationships", "pets-fear-loud-noises", "hotel-guest-safety", "qr-scanning-personal-information", "loneliness-and-social-isolation", "winter-accidents-older-adults", "phone-number-authentication-risks", "losing-sight-in-crowds", "convenience-and-privacy-choices", "qr-code-inventor", "smartphone-emergency-sos", "dog-owner-voice", "cat-owner-memory", "pets-earthquake-prediction", "disaster-family-contact", "dementia-early-signs", "dementia-forgetfulness", "young-onset-dementia", "care-levels", "care-insurance-age", "senior-care-facility-types", "found-lost-dog", "child-lost-shopping-parent-response", "pet-microchip-registration-certificate", "dementia-sos-network-preregistration", "lost-pet-photo-poster", "missing-indoor-cat-first-response", "phone-lost-family-contact-backup", "found-lost-child-safe-help", "qr-code-print-size-margin", "senior-emergency-medical-information-kit", "pet-disaster-kit-checklist", "pet-evacuation-together", "missing-pet-shelter-search", "older-person-lost-approach", "dog-license-vaccine-tag-idtag", "found-cat-owner-contact", "child-school-route-help-points", "elderly-family-care-role-sharing", "umbrella-mixup-prevention", "emergency-call-describe-location", "pet-found-call-owner-check", "lost-property-inquiry-details"].includes(article.slug)) return null;
  const kind = articleCtaKind(article);
  return kind === "existing" ? null : { ...SERVICE_CTAS[kind], kind };
}
