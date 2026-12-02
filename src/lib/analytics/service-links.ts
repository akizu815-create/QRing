import { sendGaEvent } from "./gtag";

// Single source of truth for the `column_service_click` measurement policy:
// only links to these service pages are measured. ColumnServiceLink and the
// in-body link rendering in ColumnArticle both go through the helpers in
// this module, so the allowlist cannot drift between call sites. Adding or
// removing a destination here is a measurement-policy change.
export const SERVICE_LINK_HREFS: ReadonlySet<string> = new Set([
  "/service/",
  "/service/#privacy-call",
  "/use-cases/elderly/",
  "/use-cases/pets/",
  "/use-cases/belongings/",
  "/municipalities/",
  "/collaboration/",
]);

// Article bodies may store a link as an absolute URL. Compare and report
// hrefs in site-path form; this is the same normalisation ColumnArticle
// already applies to body links when deduplicating related links.
export function normalizeSiteHref(href: string): string {
  return href.replace(/^https:\/\/www\.qring\.jp/, "");
}

export function isTrackedServiceHref(href: string): boolean {
  return SERVICE_LINK_HREFS.has(normalizeSiteHref(href));
}

// Sends `column_service_click` for an allowlisted href, at most once per
// call. Callers must attach this to exactly one click handler per anchor so
// a single click can never send the event twice.
export function trackColumnServiceClick(params: {
  slug: string;
  category: string;
  href: string;
  placement: string;
  kind: string;
}): void {
  if (!isTrackedServiceHref(params.href)) return;
  sendGaEvent("column_service_click", {
    article_slug: params.slug,
    article_category: params.category,
    destination_page: normalizeSiteHref(params.href),
    placement: params.placement,
    cta_type: params.kind,
  });
}
