import type { Metadata } from "next"
import Link from "next/link"
import { Download, Play } from "lucide-react"
import { PrintableSudokuDownloads } from "@/components/printable-sudoku-downloads"
import { Button } from "@/components/ui/button"
import { localizedAlternates, defaultOgImage } from "@/lib/seo-locales"

const url = "https://www.sudokustudio.app/printable-sudoku"

export const metadata: Metadata = {
  title: "Free Printable Sudoku PDF: Easy to Hard (With Answers)",
  description:
    "Download free printable Sudoku PDF sheets with answer keys. Choose easy, medium, hard, or senior large-print puzzles—instant PDF download, no sign-up.",
  alternates: localizedAlternates("en", "/printable-sudoku"),
  openGraph: {
    images: [defaultOgImage],
    title: "Free Printable Sudoku PDF: Easy to Hard (With Answers)",
    description:
      "Download free printable Sudoku PDF sheets with answer keys. Choose easy, medium, hard, or senior large-print puzzles—instant PDF download, no sign-up.",
    url,
    type: "article",
  },
}

export default function PrintableSudokuPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b bg-slate-50 px-4 py-8 sm:py-10">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
                Free Printable Sudoku Puzzles PDF (With Answers)
              </h1>
              <p className="mt-2 text-base leading-7 text-gray-700">
                Instant vector PDF downloads for home, classroom, and senior centers. Every sheet includes a full answer
                key on separate pages.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="default">
                <Link href="/api/printable-sudoku?level=4-per-page" prefetch={false}>
                  <Download className="mr-2 h-4 w-4" />
                  Download 4-Per-Page PDF
                </Link>
              </Button>
              <Button asChild variant="outline" size="default">
                <Link href="/play">
                  <Play className="mr-2 h-4 w-4" />
                  Play Online
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-5xl">
          <PrintableSudokuDownloads locale="en" />

          <nav aria-label="Printable collections" className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ["/printable-sudoku/easy", "Easy printable Sudoku", "Beginner puzzles with many givens"],
              ["/printable-sudoku/with-answers", "Sudoku with answers", "Every pack includes full solutions"],
              ["/printable-sudoku/large-print", "Large print Sudoku", "Big digits for seniors and low vision"],
              ["/printable-sudoku/4-per-page", "4 per page Sudoku PDF", "Compact 4-grid sheets to save paper"],
              ["/printable-sudoku/for-kids-4x4", "4x4 Sudoku for kids", "Kindergarten & ages 4–8 beginner grids"],
              ["/printable-sudoku/6x6-for-kids", "6x6 Sudoku for kids", "Elementary ages 7–11 logic sheets"],
            ].map(([href, title, note]) => (
              <Link key={href} href={href} className="rounded-lg border p-4 hover:border-blue-300">
                <span className="block font-semibold text-gray-950">{title}</span>
                <span className="mt-1 block text-sm text-slate-500">{note}</span>
              </Link>
            ))}
          </nav>

          <article className="prose prose-slate mt-12 max-w-none">
            <h2>Why printable Sudoku pages work well</h2>
            <p>
              Printable Sudoku is ideal when you want to solve without a screen, prepare
              classroom activities, or give seniors and kids a clear paper puzzle. Easy
              sheets are best for beginners, while hard puzzles with answers are useful
              for serious practice.
            </p>
            <h2>What to print first</h2>
            <p>
              If you are new to Sudoku, start with easy puzzles and answer keys. If you
              already know the basic rules, use medium puzzles for daily practice. Hard
              Sudoku puzzles are best after you understand candidates and elimination.
            </p>
            <h2>Learn before you print</h2>
            <p>
              Not sure where to begin? Read our{" "}
              <Link href="/how-to-play-sudoku">step-by-step Sudoku guide</Link> or review
              the <Link href="/sudoku-rules">basic Sudoku rules</Link> before printing a
              worksheet.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
