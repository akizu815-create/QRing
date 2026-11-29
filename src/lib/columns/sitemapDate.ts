import { articlePublishedTime, type Article } from "./types";

// Only recorded publication/update dates; review dates and build clocks do not
// establish a public content update. Keep original timestamp precision.
export function articleSitemapLastModified(article: Pick<Article, "publishedAt" | "publishedTimestamp" | "updatedAt">) {
  return article.updatedAt && article.updatedAt >= article.publishedAt
    ? article.updatedAt
    : articlePublishedTime(article);
}
