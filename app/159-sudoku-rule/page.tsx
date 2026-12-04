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
      <section className="space-y-4 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">How the 159 rule works</h2>
        <p>Number the columns 1 to 9 from left to right. In every row, the digit in column 1 is the column number where that row’s 1 sits. The digit in column 5 is the column number of the row’s 5, and the digit in column 9 is the column number of the row’s 9.</p>
        <p>The rule works in both directions. If a row has 7 in column 1, the 1 must be in column 7. If you already know the 1 is in column 7, column 1 must contain 7. Each row still holds 1 to 9 exactly once, and the column and 3×3 box rules are unchanged.</p>
      </section>
      <section className="space-y-4 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Solving tips for 159 Sudoku</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Translate every clue in columns 1, 5 and 9.</strong> A given digit there is also a placement for 1, 5 or 9 somewhere else in the row. Fill in those placements first.</li>
          <li><strong>Use eliminations both ways.</strong> If the row’s 1 cannot go in column 4, then column 1 cannot contain 4. If column 9 cannot hold 3, the 9 cannot sit in column 3.</li>
          <li><strong>Watch the self-pointing cases.</strong> A 1 in column 1, a 5 in column 5, or a 9 in column 9 points to its own square. That is allowed and often breaks a row open.</li>
          <li><strong>Combine with normal scanning.</strong> The clue columns still follow the column rule, so each digit appears in column 1 only once. That limits where the 1s can sit across all nine rows.</li>
        </ul>
      </section>
      <section className="space-y-4 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Questions about the 159 rule</h2>
        <div>
          <h3 className="font-semibold text-slate-950">Is 159 Sudoku harder than classic Sudoku?</h3>
          <p>Puzzles usually start with fewer givens because the extra rule supplies information. Once you read columns 1, 5 and 9 as positions, most steps feel like classic scanning.</p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-950">Does the rule apply to every row?</h3>
          <p>Yes. All nine rows follow it. Some puzzles also apply the same idea to rows 1, 5 and 9 for columns, but only when the puzzle states that rule.</p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-950">Can I practice classic Sudoku first?</h3>
          <p>Yes. If rows, columns and boxes still feel new, start with <Link href="/how-to-play-sudoku" className="text-blue-700 underline">how to play Sudoku</Link> or an <Link href="/play" className="text-blue-700 underline">easy online puzzle</Link>.</p>
        </div>
      </section>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link href="/sudoku-rules" className="font-medium text-blue-700 underline">Review the classic Sudoku rules</Link>
        <Link href="/variants" className="font-medium text-blue-700 underline">Explore other Sudoku variants</Link>
        <Link href="/word-sudoku" className="font-medium text-blue-700 underline">Try Word Sudoku</Link>
      </p>
    </main>
  )
}
