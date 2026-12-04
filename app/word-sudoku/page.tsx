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
      </section>
      <section className="max-w-2xl space-y-3 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Word Sudoku rules</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li>Each puzzle uses nine different letters instead of the digits 1 to 9.</li>
          <li>Every row, every column and every 3×3 box must contain each of the nine letters exactly once.</li>
          <li>Given letters cannot be changed. Fill the empty cells using logic, not guessing.</li>
          <li>When the grid is complete, the highlighted top row spells a nine-letter word.</li>
        </ol>
        <p>The logic is the same as in number Sudoku. Letters are only symbols, so a puzzle that can be solved with digits can be solved with letters in exactly the same way.</p>
      </section>
      <section className="max-w-2xl space-y-3 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Tips for solving letter puzzles</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Write the letter set down.</strong> Keep the nine letters in alphabetical order beside the grid so you can check what is missing quickly.</li>
          <li><strong>Scan one letter at a time.</strong> Pick a letter, find every row, column and box that already has it, and look for the one box cell left.</li>
          <li><strong>Use the hidden word late, not early.</strong> Guessing the word can lead you astray. Treat it as a check once most of the top row is filled.</li>
          <li><strong>Check often.</strong> The check button marks wrong letters so you can fix a mistake before it spreads.</li>
        </ul>
      </section>
      <section className="max-w-2xl space-y-4 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Questions about Word Sudoku</h2>
        <div>
          <h3 className="font-semibold text-slate-950">Is Word Sudoku good for kids?</h3>
          <p>Yes. Letters make the puzzle feel like a word game, and the hidden word gives a clear goal. Younger players can start with our <Link href="/printable-sudoku/easy" className="text-blue-700 underline">easy printable Sudoku</Link>.</p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-950">Do I need to know the word to solve it?</h3>
          <p>No. Every puzzle has a single solution that you can reach with normal Sudoku logic. The word is a reward at the end.</p>
        </div>
      </section>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link href="/sudoku-rules" className="font-medium text-blue-700 underline">Review the classic Sudoku rules</Link>
        <Link href="/strategies" className="font-medium text-blue-700 underline">Learn solving strategies</Link>
        <Link href="/159-sudoku-rule" className="font-medium text-blue-700 underline">Try the 159 Sudoku rule</Link>
      </p>
    </main>
  )
}
