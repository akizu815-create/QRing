import { SERVICE_DEFINITION } from "@/content/serviceDefinition";
import { SEO_PAGES, SITE_URL, type SeoPage } from "@/lib/seo";

export default function PageStructuredData({ page: key }: { page: SeoPage }) {
  const page = SEO_PAGES[key];
  const url = `${SITE_URL}${page.path}`;
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const graph: Record<string, unknown>[] = [];
  // Organization / WebSite の実体はHOMEだけに定義し、各ページから同じ@idを参照する。
  if (key === "home") {
    graph.push(
      {
        "@type": "Organization", "@id": organizationId,
        name: "株式会社QRing", alternateName: "QRing", legalName: "株式会社QRing", url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo-black.svg`,
        address: { "@type": "PostalAddress", postalCode: "170-0005", addressRegion: "東京都", addressLocality: "豊島区", streetAddress: "南大塚2丁目37番5号 RENEX Otsuka 10階", addressCountry: "JP" },
        telephone: "+81-3-6555-8000", email: "info@qring.jp",
        contactPoint: { "@type": "ContactPoint", contactType: "お問い合わせ", telephone: "+81-3-6555-8000", email: "info@qring.jp", url: "https://axb.qring.jp/contact", availableLanguage: "Japanese" },
        // Public government identity record, verified against the company name/address.
        // No unverified social account or third-party event article is a sameAs.
        sameAs: ["https://info.gbiz.go.jp/hojin/ichiran?hojinBango=2013301055255"],
      },
      { "@type": "WebSite", "@id": websiteId, name: "株式会社QRing｜つながるQR", url: `${SITE_URL}/`, inLanguage: "ja-JP", publisher: { "@id": organizationId } },
    );
  }
  graph.push({
    "@type": "WebPage", "@id": `${url}#webpage`, url,
    name: page.title, description: page.description, inLanguage: "ja-JP",
    isPartOf: { "@id": websiteId }, publisher: { "@id": organizationId },
  });
  if (key !== "home") {
    // Reflect the existing HOME → page navigation, without inventing parent URLs.
    const breadcrumbId = `${url}#breadcrumb`;
    graph[graph.length - 1].breadcrumb = { "@id": breadcrumbId };
    graph.push({
      "@type": "BreadcrumbList", "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "HOME", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: page.title.split("｜")[0], item: url },
      ],
    });
  }
  if (key === "service") {
    graph[0].mainEntity = { "@id": `${url}#service` };
    graph.push({
      "@type": "Service", "@id": `${url}#service`, name: "つながるQR", url,
      description: SERVICE_DEFINITION,
      provider: { "@id": organizationId }, areaServed: { "@type": "Country", name: "日本" },
    });
  }
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
