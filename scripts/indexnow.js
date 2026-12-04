// Pushes sitemap URLs to IndexNow (Bing, Yandex and others). Run after a deploy: `node scripts/indexnow.js [path ...]`.
// With no arguments it submits every URL in public/sitemap.xml.
const fs = require("fs")
const path = require("path")

const host = "www.sudokustudio.app"
const key = "9f3c6b1e2a7d48e5b0c4f8a1d6e2b7c3"
const root = path.join(__dirname, "..")

const args = process.argv.slice(2)
const urlList = args.length
  ? args.map((p) => (p.startsWith("http") ? p : `https://${host}${p.startsWith("/") ? p : `/${p}`}`))
  : [...fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

async function main() {
  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  })
  console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} URLs`)
  if (!response.ok && response.status !== 202) {
    console.log(await response.text())
    process.exitCode = 1
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
