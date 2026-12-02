"use client";

import type { ReactNode } from "react";
import { CONTACT_URL, trackContactClick, type ContactPlacement } from "@/lib/analytics/contact";

type Props = {
  placement: ContactPlacement;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

// A link to the contact page that sends the transition-only `contact_click`
// event. Rendering (href, classes, target) is identical to the plain anchor
// it replaces; the optional onClick is for callers that already had one
// (for example closing the mobile menu) and runs after tracking.
export default function ContactLink({ placement, children, className, target, rel, ariaLabel, onClick }: Props) {
  function handleClick() {
    trackContactClick(placement);
    onClick?.();
  }
  return (
    <a href={CONTACT_URL} className={className} target={target} rel={rel} aria-label={ariaLabel} onClick={handleClick} data-contact-link={placement}>
      {children}
    </a>
  );
}
