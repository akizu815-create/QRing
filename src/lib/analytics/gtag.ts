// Shared GA4 (gtag.js) event sender.
//
// Silently does nothing when gtag has not loaded yet (for example a click
// that happens before hydration), matching the behaviour the individual
// tracking components have always had. Event parameters must never contain
// personal information; each event defines its own allowlisted parameters
// at the call site (see service-links.ts and contact.ts).
type GtagEventCommand = (
  command: "event",
  name: string,
  parameters: Record<string, string>,
) => void;

export function sendGaEvent(name: string, parameters: Record<string, string>): void {
  if (typeof window === "undefined") return;
  const { gtag } = window as Window & { gtag?: GtagEventCommand };
  if (typeof gtag === "function") gtag("event", name, parameters);
}
