import curatedPicks from "@/config/serviceColumnPicks.json";
const SERVICE_COLUMN_PICKS: Record<string, { slugs: readonly string[]; intro: string }> = curatedPicks;
import type { Article } from "@/lib/columns/types";
import { getPublishedArticles } from "@/lib/columns";
import { latestArticles } from "@/lib/columns/navigation";
import RecentColumnLinks from "./RecentColumnLinks";
export default function RelatedServiceColumns({ serviceHref, id }: { serviceHref: string; id: string }) {
  const published = getPublishedArticles().filter((a) => !a.publicationPending);
  const selection = SERVICE_COLUMN_PICKS[serviceHref];
  const articles = selection
    ? selection.slugs.map((slug) => published.find((a) => a.slug === slug)).filter((a): a is Article => !!a)
    : latestArticles(published, { serviceHref });
  if (!articles.length) return null;
  return <section className="py-16 md:py-24" aria-labelledby={id}><div className="container-narrow"><p className="eyebrow">COLUMN</p><h2 id={id} className="mt-6 font-serif text-2xl font-light leading-relaxed md:text-3xl">関連するコラム</h2>{selection && <p className="body-jp mt-5 text-sm text-ink/75">{selection.intro}</p>}<RecentColumnLinks articles={articles} /></div></section>;
}
