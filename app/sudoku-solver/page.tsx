import type { Metadata } from "next"
import Link from "next/link"
import { SudokuSolver } from "@/components/sudoku-solver"
import { defaultOgImage } from "@/lib/seo-locales"

const url = "https://www.sudokustudio.app/sudoku-solver"
const title = "Sudoku Solver Step by Step: Next Step Hint & Logic Explanation"
const description =
  "Free online Sudoku solver with step-by-step explanations and candidate notes. Find the next logical move (Naked Single, Hidden Single, Pairs, X-Wing) or solve any 9x9 puzzle instantly."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: [defaultOgImage] },
}

const faqs = [
  {
    question: "How does the Sudoku solver work?",
    answer:
      "The solver fills the empty square with the fewest possible digits first, tries each option, and backs up when a choice leads to a contradiction. It keeps searching after the first answer so it can tell you whether the puzzle has one solution or several.",
  },
  {
    question: "Why does the solver say my puzzle has more than one solution?",
    answer:
      "A proper Sudoku has exactly one answer. If a clue was left out or typed in the wrong square, several grids may fit. Double-check the givens against your newspaper, book or app; one possible solution is still shown.",
  },
  {
    question: "Can I get a next-step hint with a logic explanation without spoiling the whole puzzle?",
    answer:
      "Yes. Press Explain Next Step to see the exact solving technique (such as Naked Single, Hidden Single, Locked Candidates, Naked Pair, X-Wing, or XY-Wing) and why that move works, or press Show Candidates to view pencil marks across the board.",
  },
  {
    question: "What is the minimum number of clues a Sudoku needs?",
    answer:
      "A standard 9x9 Sudoku with a single solution needs at least 17 given numbers. That was proven by an exhaustive computer search in 2012, so the solver asks for at least 17 clues.",
  },
  {
    question: "Does the solver work for hard and expert puzzles?",
    answer:
      "Yes. Any valid 9x9 puzzle, from easy newspaper grids to the hardest known puzzles, is solved in well under a second in your browser. Nothing is sent to a server.",
  },
]

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "SudokuStudio Sudoku Solver",
    url,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
]

export default function SudokuSolverPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b bg-slate-50 px-4 py-6 sm:py-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold tracking-tight text-gray-950 sm:text-3xl">
            Sudoku Solver: Step-by-Step Hint &amp; Next Move Explainer
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-700 sm:text-base">
            Stuck on a puzzle from the NYT, a newspaper, or another app? Enter the given numbers and press{" "}
            <strong className="font-semibold text-gray-950">Explain Next Step</strong> to see the exact logic behind the
            next move, toggle candidate notes, or solve the entire 9×9 grid at once.
          </p>
          <div className="mt-5">
            <SudokuSolver />
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-4xl gap-10 leading-7 text-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-950">How to use the Sudoku solver</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-6">
              <li>Click a square and type a digit from 1 to 9, or use the number pad. Arrow keys move between squares.</li>
              <li>Enter only the numbers printed in the original puzzle. Leave every other square empty.</li>
              <li>
                Or paste the puzzle as 81 characters, row by row, with 0 or a dot for blanks, and press Load pasted puzzle.
              </li>
              <li>Press Solve to see the full answer, or Reveal one square for a single hint.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-950">
              How to solve Sudoku when stuck (Why a live board beats AI chat)
            </h2>
            <p className="mt-4">
              Text-based AI chatbots cannot reliably track 81 spatial coordinates, 27 intersecting houses, and pencil-mark
              eliminations at the same time. When you are stuck on a puzzle, use the interactive grid above to run deterministic
              candidate deduction in your browser:
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg border">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50 text-slate-900">
                  <tr>
                    <th className="p-3 font-semibold">Stuck Situation</th>
                    <th className="p-3 font-semibold">Technique to Check</th>
                    <th className="p-3 font-semibold">Interactive Action on SudokuStudio</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="p-3">A row, column, or 3×3 box is almost full</td>
                    <td className="p-3">
                      <Link href="/strategies/naked-single" className="font-medium text-blue-700 underline">
                        Naked Single
                      </Link>
                    </td>
                    <td className="p-3">Press <strong>Show Candidates</strong> to spot cells with only 1 pencil mark</td>
                  </tr>
                  <tr>
                    <td className="p-3">Every empty square has 3+ candidates</td>
                    <td className="p-3">
                      <Link href="/strategies/hidden-single" className="font-medium text-blue-700 underline">
                        Hidden Single
                      </Link>
                    </td>
                    <td className="p-3">Press <strong>Explain Next Step</strong> to highlight the house where a digit fits only once</td>
                  </tr>
                  <tr>
                    <td className="p-3">No singles exist anywhere on the board</td>
                    <td className="p-3">
                      <Link href="/strategies/locked-candidates" className="font-medium text-blue-700 underline">
                        Locked Candidates
                      </Link>{" "}
                      /{" "}
                      <Link href="/strategies/naked-pairs" className="font-medium text-blue-700 underline">
                        Naked Pairs
                      </Link>
                    </td>
                    <td className="p-3">Use <strong>Explain Next Step</strong> to eliminate blocked pencil marks first</td>
                  </tr>
                  <tr>
                    <td className="p-3">Hard / NYT / Expert endgame bottleneck</td>
                    <td className="p-3">
                      <Link href="/strategies/x-wing" className="font-medium text-blue-700 underline">
                        X-Wing
                      </Link>{" "}
                      /{" "}
                      <Link href="/strategies/xy-wing" className="font-medium text-blue-700 underline">
                        XY-Wing
                      </Link>
                    </td>
                    <td className="p-3">
                      Run <strong>Explain Next Step</strong> or train on{" "}
                      <Link href="/sudoku-practice" className="font-medium text-blue-700 underline">
                        interactive X-Wing / XY-Wing boards
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Prefer to play with step-by-step hints that explain each move? Open the{" "}
              <Link href="/play" className="text-blue-700 underline underline-offset-4">online Sudoku game</Link> or try today&apos;s{" "}
              <Link href="/daily-sudoku" className="text-blue-700 underline underline-offset-4">daily Sudoku</Link>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-950">Frequently asked questions</h2>
            <div className="mt-4 space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-gray-950">{faq.question}</h3>
                  <p className="mt-2">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </main>
  )
}
