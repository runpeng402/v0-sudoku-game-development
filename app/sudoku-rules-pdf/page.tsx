import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Sudoku Rules PDF | Free Printable Guide and Practice Puzzle",
  description: "Download a free two-page Sudoku rules PDF with a beginner practice puzzle and a separate answer sheet.",
  alternates: { canonical: "/sudoku-rules-pdf" },
}

export default function SudokuRulesPdfPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Sudoku rules PDF</h1>
        <p className="leading-7 text-slate-700">Download a printable rules sheet with an easy practice puzzle and a separate answer page.</p>
      </header>
      <div className="space-y-3 rounded-xl border border-blue-200 bg-blue-50 p-5 sm:p-6">
        <Button asChild><a href="/sudoku-rules-pdf/download" rel="nofollow">Download Sudoku rules PDF</a></Button>
        <p className="text-sm text-slate-700">Free PDF · 2 pages · US Letter. For A4 paper, choose “Fit to page” when printing.</p>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What’s inside the printable guide?</h2>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>The row, column, and 3×3 box rules, a tip for finding a first move, and one practice grid.</li>
          <li>A completed grid on its own page. Print only page 1 if you want to hand out the exercise before the answer.</li>
        </ol>
      </section>
      <section className="space-y-3 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">The Sudoku rules in short</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Rows:</strong> every row of nine squares contains the digits 1 to 9 exactly once.</li>
          <li><strong>Columns:</strong> every column of nine squares contains the digits 1 to 9 exactly once.</li>
          <li><strong>Boxes:</strong> every 3×3 box contains the digits 1 to 9 exactly once.</li>
          <li><strong>Givens stay fixed:</strong> the printed digits are part of the puzzle and never change.</li>
        </ol>
        <p>A well-made Sudoku has exactly one solution, so you never need to guess. If a digit fits in only one square of a row, column or box, it belongs there.</p>
      </section>
      <section className="space-y-3 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">How to use the PDF</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>In class:</strong> print page 1 for each student, read the rules together, then let students solve the practice grid. Hand out page 2 afterwards for self-checking.</li>
          <li><strong>At home:</strong> keep the sheet next to a puzzle book as a quick reminder of the rules and the first-move tip.</li>
          <li><strong>For new players:</strong> solve the grid in pencil and mark candidates in the corners of squares until one choice is left.</li>
        </ul>
      </section>
      <section className="space-y-4 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Questions</h2>
        <div>
          <h3 className="font-semibold text-slate-950">Can I print several copies?</h3>
          <p>Yes. Print as many copies as you need for personal, family or classroom use.</p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-950">Where can I find more practice puzzles?</h3>
          <p>Print a full sheet from <Link href="/printable-sudoku/with-answers" className="text-blue-700 underline">printable Sudoku with answers</Link>, try <Link href="/printable-sudoku/large-print" className="text-blue-700 underline">large print Sudoku</Link>, or play today’s <Link href="/daily-sudoku" className="text-blue-700 underline">daily Sudoku</Link> online.</p>
        </div>
      </section>
      <section className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className="font-medium text-blue-700 underline" href="/sudoku-rules">Read the rules online</Link>
        <Link className="font-medium text-blue-700 underline" href="/printable-sudoku">Download more printable puzzles</Link>
      </section>
    </main>
  )
}
