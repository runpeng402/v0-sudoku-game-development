import type { Metadata } from "next"
import { defaultOgImage } from "@/lib/seo-locales"
import Link from "next/link"
import { SudokuTrainingAccess } from "@/components/sudoku-training-access"
import { trainingPaymentsEnabled } from "@/lib/sudoku-training-payments"

const title = "Sudoku Practice Exercises: 9 Technique Modules"
const description =
  "Practice Sudoku solving techniques from naked singles to XY-Wing with interactive exercises, hints and independent checks."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/sudoku-practice" },
  openGraph: { title, description, url: "/sudoku-practice", type: "website", images: [defaultOgImage] },
}

export default function SudokuPracticePage() {
  const paymentsEnabled = trainingPaymentsEnabled()

  return (
    <main className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:py-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Sudoku Practice Exercises (9 Technique Modules)
          </h1>
          {paymentsEnabled && (
            <Link href="/pricing" className="text-sm font-semibold text-blue-700 underline">
              Unlock all 90 boards →
            </Link>
          )}
        </div>
        <p className="text-sm leading-6 text-slate-700">
          {paymentsEnabled
            ? "Start with 9 free exercises (1 per module). Unlock the full 90-board pack across Beginner, Intermediate, and Advanced levels. "
            : "Work through 9 free interactive exercises, one in each technique module from Naked Singles to XY-Wing. "}
          Place digits or eliminate candidates directly on the board below.
        </p>
      </header>

      <SudokuTrainingAccess />

      <section aria-labelledby="techniques" className="max-w-2xl space-y-4 leading-7 text-slate-700">
        <h2 id="techniques" className="text-2xl font-semibold text-slate-950">Beginner techniques</h2>
        <dl className="space-y-4">
          <div>
            <dt className="font-semibold text-slate-950">Naked single</dt>
            <dd>Cross out every digit already in a square’s row, column or box. If just one digit is left, it belongs in that square.</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">Hidden single</dt>
            <dd>Choose one missing digit and look for every place it could go in a row. If it fits in only one square, that square must take it even when the square has other candidates.</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-950">Locked candidates</dt>
            <dd>If all possible positions for a digit in one box share a row or column, that line cannot contain the digit anywhere outside the box. In these exercises, choose the digit to remove from the marked square.</dd>
          </div>
        </dl>
        <p>
          Need a refresher on rows, columns and boxes?{" "}
          <Link href="/sudoku-rules" className="text-blue-700 underline underline-offset-4">Review the Sudoku rules</Link>.
        </p>
      </section>
    </main>
  )
}
