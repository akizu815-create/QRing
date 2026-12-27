import { sendGaEvent } from "./gtag";

export const CONTACT_URL = "https://axb.qring.jp/contact";

// `contact_click` measures the transition towards the contact page only.
// It is not an inquiry completion and must not be registered as a key
// event; completions are measured on the axb side, not here.
//
// Parameters are intentionally minimal and contain no personal information:
// - placement: which link was clicked.
// - destination_page: the link target, kept explicit so a future second
//   contact destination can be told apart.
// No from_page parameter is sent: GA4 attaches the page path of the page
// the event fired on to every event (the built-in page-path dimension),
// so the originating page is already available without a custom parameter.
export type ContactPlacement =
  | "header"
  | "header-mobile"
  | "footer"
  | "collaboration-hero"
  | "collaboration-middle"
  | "collaboration-bottom"
  | "news-oem-partner-top"
  | "news-oem-partner-middle"
  | "news-oem-partner-bottom"
  | "column-municipal-cta"
  | "home-consultation"
  | "contact-fallback"
  | "municipalities-hero"
  | "municipalities-bottom"
  | "service-contact"
  | "price-contact"
  | "home-price-contact"
  | "faq-contact"
  | "news-mimaru-contact";

export function trackContactClick(placement: ContactPlacement): void {
  sendGaEvent("contact_click", {
    placement,
    destination_page: CONTACT_URL,
  });
}
