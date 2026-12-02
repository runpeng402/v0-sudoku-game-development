import type { Metadata } from "next"
import Link from "next/link"
import { WordSudokuGame } from "@/components/word-sudoku-game"

export const metadata: Metadata = {
  title: "How to Play Word Sudoku | Free Interactive Puzzles",
  description: "Learn how to play Word Sudoku and solve three free letter puzzles. Fill the grid to reveal a nine-letter word.",
  alternates: { canonical: "/word-sudoku" },
}

export default function WordSudokuPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-7 px-4 py-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">How to play Word Sudoku</h1>
        <p className="max-w-2xl leading-7 text-slate-700">Use the nine letters provided in the puzzle. Each letter appears once in every row, column, and 3×3 box. Solve the grid to reveal a word in the highlighted first row.</p>
      </header>
      <WordSudokuGame />
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Find your first letter</h2>
        <p className="max-w-2xl text-slate-700">Choose a row with only a few empty cells. Note which letters it is missing, then rule out any letter already in the selected cell’s column or box. Place a letter when only one choice remains.</p>
        <Link href="/sudoku-rules" className="inline-block font-medium text-blue-700 underline">Review the classic Sudoku rules</Link>
      </section>
    </main>
  )
}
