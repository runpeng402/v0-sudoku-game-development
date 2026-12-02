import type { Metadata } from "next"
import Link from "next/link"
import { SudokuRuleQuiz } from "@/components/sudoku-rule-quiz"

export const metadata: Metadata = {
  title: "What Is the 159 Rule in Sudoku? | SudokuStudio",
  description: "Learn the 159 Sudoku indexing rule with three interactive row exercises for columns 1, 5, and 9.",
  alternates: { canonical: "/159-sudoku-rule" },
}

function ExampleRow({ cells }: { cells: (number | null)[] }) {
  return (
    <table className="mb-4 w-full max-w-sm table-fixed border-collapse text-center text-sm">
      <caption className="sr-only">Example Sudoku row. A dash marks an empty cell.</caption>
      <thead><tr>{cells.map((_, index) => <th key={index} scope="col" className="p-1">{index + 1}</th>)}</tr></thead>
      <tbody><tr>{cells.map((digit, index) => (
        <td key={index} className={`h-10 border ${[0, 4, 8].includes(index) ? "bg-blue-100 font-bold" : "bg-white"}`}>
          {digit ?? "–"}
        </td>
      ))}</tr></tbody>
    </table>
  )
}

export default function Sudoku159RulePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">What is the 159 rule in Sudoku?</h1>
        <p className="leading-7 text-slate-700">In 159 Sudoku, columns 1, 5, and 9 tell you where the digits 1, 5, and 9 belong in the same row. The usual row, column, and box rules still apply.</p>
      </header>
      <dl className="grid gap-3 rounded-xl border p-4 sm:grid-cols-3">
        {[1, 5, 9].map((digit) => <div key={digit}>
          <dt className="font-semibold">Column {digit}</dt>
          <dd className="text-sm text-slate-700">Points to the column containing {digit}.</dd>
        </div>)}
      </dl>
      <section className="space-y-5">
        <h2 className="text-xl font-semibold">Practice reading the clues</h2>
        <p className="text-slate-700">The numbers above each row are column positions. Each row below is a separate example.</p>
        <SudokuRuleQuiz question="Column 1 contains 6. Where does the 1 go?" choices={["Column 1", "Column 6", "Column 9"]}
          correct={1} explanation="Correct. The 6 points to column 6, so put 1 there in the same row."
          retry="Read the 6 as a column position, then try again.">
          <ExampleRow cells={[6, null, null, null, null, null, null, null, null]} />
        </SudokuRuleQuiz>
        <SudokuRuleQuiz question="The 5 is in column 3. What goes in column 5?" choices={["3", "5", "9"]}
          correct={0} explanation="Correct. Column 5 must contain 3 because the 5 sits in column 3."
          retry="Column 5 stores the position of the 5. Check the column number above it.">
          <ExampleRow cells={[null, null, 5, null, null, null, null, null, null]} />
        </SudokuRuleQuiz>
        <SudokuRuleQuiz question="Column 9 contains 9. Where does the 9 go?" choices={["Column 1", "Column 5", "Column 9"]}
          correct={2} explanation="Correct. A clue can point to its own cell. There is still only one 9 in the row."
          retry="Follow the position shown by the clue, even if it points to itself.">
          <ExampleRow cells={[null, null, null, null, null, null, null, null, 9]} />
        </SudokuRuleQuiz>
      </section>
      <Link href="/sudoku-rules" className="font-medium text-blue-700 underline">Review the classic Sudoku rules</Link>
    </main>
  )
}
