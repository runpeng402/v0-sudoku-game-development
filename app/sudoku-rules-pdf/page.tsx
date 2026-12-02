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
        <Button asChild><a href="/sudoku-rules-pdf/download">Download Sudoku rules PDF</a></Button>
        <p className="text-sm text-slate-700">Free PDF · 2 pages · US Letter. For A4 paper, choose “Fit to page” when printing.</p>
      </div>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What’s inside the printable guide?</h2>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>The row, column, and 3×3 box rules, a tip for finding a first move, and one practice grid.</li>
          <li>A completed grid on its own page. Print only page 1 if you want to hand out the exercise before the answer.</li>
        </ol>
      </section>
      <section className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className="font-medium text-blue-700 underline" href="/sudoku-rules">Read the rules online</Link>
        <Link className="font-medium text-blue-700 underline" href="/printable-sudoku">Download more printable puzzles</Link>
      </section>
    </main>
  )
}
