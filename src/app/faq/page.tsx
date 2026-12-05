import RelatedServiceColumns from "@/components/columns/RelatedServiceColumns";
import { pageMetadata } from "@/lib/seo";
import PageStructuredData from "@/components/PageStructuredData";
import PageHeader from "@/components/PageHeader";
import FaqAccordion from "./FaqAccordion";

export const metadata = pageMetadata("faq");

export default function FaqPage() {
  return (
    <>
      <PageStructuredData page="faq" />
      <PageHeader tone="charcoal" eyebrow="FAQ" en="FAQ" heading="よくあるご質問" />
      <section className="py-24 md:py-32">
        <div className="container-narrow">

          <FaqAccordion />
        </div>
      </section>
      <RelatedServiceColumns serviceHref="/faq/" id="faq-columns" />
    </>
  );
}
