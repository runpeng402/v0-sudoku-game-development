// Retired URLs that return HTTP 410 Gone (and are automatically excluded from sitemap.xml).
//
// CONSTITUTION RULE (Anti-Self-Deception):
// 1. NEVER 410 a URL based on guesswork. Only add a path here after checking real Google Search Console (GSC) data:
//    - Indexed for >= 7 to 14 days (or >= 72h after full crawl on an active site)
//    - Average position > 60 (Page 6+) with low/zero impressions and 0 clicks, AND zero external backlinks.
//    - Pages in Position 1-30 (Pages 1-3) or Position 31-60 (Pages 4-6) with healthy impressions/CTR must be optimized in-place, NEVER 410'd.
// 2. Previously 301-redirected zombie blog stubs that have no valid weight to pass and dilute topical authority return 410 Gone directly.

export interface RetiredUrlRecord {
  path: string
  retiredAt: string
  reason: string
  replacementPath?: string
}

export const RETIRED_410_URLS: RetiredUrlRecord[] = [
  {
    path: "/articles/sudoku-history",
    retiredAt: "2026-12-17",
    reason: "Deleted thin AI filler article (zero search intent, previously soft-301'd to /articles hub).",
  },
  {
    path: "/articles/mental-benefits",
    retiredAt: "2026-12-17",
    reason: "Deleted thin AI filler article (zero search intent, previously soft-301'd to /articles hub).",
  },
  {
    path: "/articles/speed-solving",
    retiredAt: "2026-12-17",
    reason: "Deleted thin AI filler article (zero search intent, previously soft-301'd to /articles hub).",
  },
  {
    path: "/articles/puzzle-creation",
    retiredAt: "2026-12-17",
    reason: "Deleted thin AI filler article (zero search intent, previously soft-301'd to /articles hub).",
  },
  ...["", "/es", "/zh"].flatMap((prefix) =>
    ["/login", "/user-center"].map((path) => ({
      path: prefix + path,
      retiredAt: "2026-12-23",
      reason: "Removed account/login system; this page no longer exists.",
    })),
  ),
]

export const RETIRED_410_PATH_SET = new Set(RETIRED_410_URLS.map((item) => item.path))
