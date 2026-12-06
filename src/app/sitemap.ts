import { OEM_PARTNER_RELEASE, getApprovedOemPartnerRelease } from "@/content/oemPartnerRelease";
import { articleSitemapLastModified } from "@/lib/columns/sitemapDate";
import { columnListPath, columnPageCount } from "@/lib/columns/navigation";
import { NEWMARKET_SUPPORT, isNewmarketSupportActive } from "@/content/newmarketSupport";
import type { MetadataRoute } from "next";
import { SEO_PAGES, SITE_URL } from "@/lib/seo";
import { getPublishedArticles } from "@/lib/columns";
import { articlePath } from "@/lib/columns/types";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getPublishedArticles().filter((a) => !a.publicationPending);
  // Article URLs come from the publication allowlist, never the legacy SEO registry.
  const staticPages = Object.entries(SEO_PAGES).filter(([key, page]) =>
    key !== "elderlyGuide" && key !== "belongingsGuide" &&
    (key !== "municipalColumns" || articles.some((a) => a.primaryAudience === "municipal")) &&
    (page.path !== NEWMARKET_SUPPORT.path || isNewmarketSupportActive())
  ).map(([, page]) => ({ url: `${SITE_URL}${page.path}` }));
  // Static/listing pages have no recorded modification date; do not invent one.
  const pagination = ["/column/", "/column/audience/municipal/"].flatMap((base) => {
    const total = articles.filter((a) => base === "/column/" || a.primaryAudience === "municipal").length;
    return Array.from({ length: columnPageCount(total) - 1 }, (_, i) => ({ url: `${SITE_URL}${columnListPath(i + 2, base)}` }));
  });
  const oem = getApprovedOemPartnerRelease();
  const news = oem ? [{ url: SITE_URL + OEM_PARTNER_RELEASE.path, lastModified: oem.modifiedOn ?? oem.publishedOn }] : [];
  return [...staticPages, ...news, ...pagination, ...articles.map((a) => ({ url: `${SITE_URL}${articlePath(a.slug)}`, lastModified: articleSitemapLastModified(a) }))];
}
