// Archive case pages (/work/:slug) and the page each belongs to.
// The parent page is where a case's back link leads; the number is the case's
// position within that page's lane.
export type ParentPath = "/tracking" | "/ads" | "/leader";

const PARENTS: Record<ParentPath, string> = {
  "/tracking": "Tracking & Measurement",
  "/ads": "Performance Ads",
  "/leader": "Brand, GTM & Full-Stack Leader",
};

const CASES: Record<string, ParentPath> = {
  "tracking-analytics": "/tracking",
  "work-from-kebun": "/tracking",
  "meta-ads-performance": "/ads",
  "cro-landing-page": "/ads",
  "rawdee-glamping": "/leader",
  "multi-brand-repositioning": "/leader",
  "customer-loop-strategy": "/leader",
};

export function getCaseParent(slug: string): { path: ParentPath; name: string } | undefined {
  const path = CASES[slug];
  return path ? { path, name: PARENTS[path] } : undefined;
}

/** Case number shown in the case header: its position within its parent page ("01", "02", …). */
export function getCaseNumber(slug: string): string {
  const path = CASES[slug];
  const siblings = Object.keys(CASES).filter((s) => CASES[s] === path);
  return String(siblings.indexOf(slug) + 1).padStart(2, "0");
}
