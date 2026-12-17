// Diagnose Google Search Console (GSC) Pages.csv export for sudokustudio.app
// Based on the objective GSC triage rule (without blind 410s):
//   - Position 1..30 (Pages 1-3): Keep & optimize title/meta/first-screen interaction in-place.
//   - Position 31..60 (Pages 4-6): Keep & strengthen if impressions/CTR show real demand.
//   - Position > 60 (Page 6+) with low impressions & 0 clicks after indexing: Candidate to 410 + rebuild under a new URL & fresh interaction structure.
//
// Usage:
//   node scripts/gsc-page-triage.cjs path/to/Pages.csv

const fs = require("node:fs")
const path = require("node:path")

function parseCsvLine(line) {
  const result = []
  let current = ""
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      inQuotes = !inQuotes
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim())
      current = ""
    } else {
      current += ch
    }
  }
  result.push(current.trim())
  return result
}

function parseNumber(raw) {
  if (!raw) return 0
  const cleaned = String(raw).replace(/[,%]/g, "").trim()
  const num = Number(cleaned)
  return Number.isFinite(num) ? num : 0
}

function main() {
  const csvPath = process.argv[2]
  if (!csvPath || !fs.existsSync(csvPath)) {
    console.log("Usage: node scripts/gsc-page-triage.cjs <GSC-Pages.csv>")
    console.log("Export 'Pages.csv' from Google Search Console -> Performance -> Pages, then pass its path.")
    process.exit(0)
  }

  const lines = fs
    .readFileSync(path.resolve(csvPath), "utf8")
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0)

  if (lines.length < 2) {
    console.error("CSV file has no data rows.")
    process.exit(1)
  }

  const rows = lines.slice(1).map((line) => {
    const cols = parseCsvLine(line)
    const url = cols[0] || ""
    const clicks = parseNumber(cols[1])
    const impressions = parseNumber(cols[2])
    const ctr = parseNumber(cols[3])
    const position = parseNumber(cols[4])
    return { url, clicks, impressions, ctr, position }
  })

  const tier1To3 = []
  const tier4To6Promising = []
  const tier410Candidates = []

  for (const r of rows) {
    if (r.position > 0 && r.position <= 30) {
      tier1To3.push(r)
    } else if (r.position > 30 && r.position <= 60 && (r.impressions >= 20 || r.clicks > 0)) {
      tier4To6Promising.push(r)
    } else if (r.position > 60 && r.clicks === 0) {
      tier410Candidates.push(r)
    }
  }

  console.log("\n=== 1. Pages 1-3 (Pos 1-30): NEVER 410 — Optimize Title/First-Screen In-Place ===")
  for (const r of tier1To3) {
    console.log(`  [KEEP] ${r.url} | Pos: ${r.position} | Impr: ${r.impressions} | Clicks: ${r.clicks} | CTR: ${r.ctr}%`)
  }

  console.log("\n=== 2. Pages 4-6 (Pos 31-60) with Impressions: NEVER 410 — Deepen Interactive Tool ===")
  for (const r of tier4To6Promising) {
    console.log(`  [BOOST] ${r.url} | Pos: ${r.position} | Impr: ${r.impressions} | Clicks: ${r.clicks} | CTR: ${r.ctr}%`)
  }

  console.log("\n=== 3. Page 6+ (Pos > 60, 0 Clicks): Candidates to 410 in lib/retired-urls.ts & Rebuild on New URL ===")
  for (const r of tier410Candidates) {
    console.log(`  [410 + REBUILD] ${r.url} | Pos: ${r.position} | Impr: ${r.impressions} | Clicks: ${r.clicks}`)
  }
}

main()
