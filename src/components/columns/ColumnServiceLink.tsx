"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { isTrackedServiceHref, trackColumnServiceClick } from "@/lib/analytics/service-links";

type Props = { href: string; slug: string; category: string; placement: string; kind: string; children: ReactNode; className?: string };
export default function ColumnServiceLink({ href, slug, category, placement, kind, children, className }: Props) {
  function track() {
    trackColumnServiceClick({ slug, category, href, placement, kind });
  }
  return <Link href={href} className={className} onClick={track} data-column-service-link={isTrackedServiceHref(href) ? placement : undefined}>{children}</Link>;
}
