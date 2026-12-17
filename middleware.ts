import { NextResponse, type NextRequest } from "next/server"
import { RETIRED_410_URLS } from "@/lib/retired-urls"

const retiredMap = new Map(RETIRED_410_URLS.map((item) => [item.path, item]))

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/"
  const record = retiredMap.get(pathname)
  if (!record) {
    return NextResponse.next()
  }

  const replacementHtml = record.replacementPath
    ? `<p>Try the rebuilt interactive tool here: <a href="${record.replacementPath}">${record.replacementPath}</a></p>`
    : `<p>Return to <a href="/">SudokuStudio</a> or use the <a href="/sudoku-solver">Step-by-Step Sudoku Solver</a>.</p>`

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="robots" content="noindex, nofollow" />
  <title>410 Gone | SudokuStudio</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 560px; margin: 80px auto; padding: 0 20px; color: #0f172a; line-height: 1.6; }
    h1 { font-size: 1.5rem; margin-bottom: 0.5rem; }
    a { color: #1d4ed8; }
  </style>
</head>
<body>
  <h1>410 Gone — This page has been permanently removed</h1>
  <p>${record.reason}</p>
  ${replacementHtml}
</body>
</html>`

  return new NextResponse(html, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=86400",
    },
  })
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icons|images|api).*)",
  ],
}
