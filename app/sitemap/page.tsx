import type { Metadata } from "next"
import Link from "next/link"
import { techniqueGuides } from "@/lib/technique-guides"

export const metadata: Metadata = {
  title: "Sitemap | SudokuStudio",
  description: "Browse SudokuStudio pages for playing, learning, printable puzzles, and Sudoku strategy guides.",
  alternates: {
    canonical: "https://www.sudokustudio.app/sitemap",
  },
}

const groups = [
  {
    title: "Play Sudoku",
    links: [
      ["/", "Free Online Sudoku"],
      ["/zh", "免费在线数独"],
      ["/es", "Sudoku gratis en línea"],
      ["/play", "Play Sudoku Online"],
      ["/daily-sudoku", "Daily Sudoku"],
      ["/sudoku-solver", "Sudoku Solver"],
      ["/word-sudoku", "Word Sudoku"],
      ["/es/sudoku-facil", "Sudoku fácil gratis"],
    ],
  },
  {
    title: "Learn Sudoku",
    links: [
      ["/how-to-play-sudoku", "How to Play Sudoku"],
      ["/zh/how-to-play-sudoku", "数独怎么玩"],
      ["/es/how-to-play-sudoku", "Cómo jugar Sudoku"],
      ["/sudoku-rules", "Sudoku Rules"],
      ["/159-sudoku-rule", "159 Sudoku Rule"],
      ["/sudoku-rules-bangla", "Sudoku Rules in Bangla"],
      ["/zh/sudoku-rules", "数独规则"],
      ["/es/sudoku-rules", "Reglas de Sudoku"],
      ["/strategies", "Sudoku Strategies"],
      ...techniqueGuides.map((guide) => [`/strategies/${guide.slug}`, guide.name]),
      ["/sudoku-practice", "Sudoku Practice Exercises"],
      ["/zh/strategies", "数独策略"],
      ["/es/strategies", "Estrategias de Sudoku"],
      ["/variants", "Sudoku Variants"],
    ],
  },
  {
    title: "Printable Sudoku",
    links: [
      ["/printable-sudoku", "Printable Sudoku PDF"],
      ["/sudoku-rules-pdf", "Sudoku Rules PDF"],
      ["/zh/printable-sudoku", "可打印数独 PDF"],
      ["/es/printable-sudoku", "Sudoku imprimible PDF"],
      ["/printable-sudoku/easy", "Easy Printable Sudoku"],
      ["/printable-sudoku/with-answers", "Printable Sudoku with Answers"],
      ["/printable-sudoku/large-print", "Large Print Sudoku"],
      ["/printable-sudoku/4-per-page", "Printable Sudoku 4 Per Page"],
      ["/printable-sudoku/for-kids-4x4", "4x4 Sudoku for Kids Printable"],
      ["/printable-sudoku/6x6-for-kids", "6x6 Sudoku Printable for Kids"],
    ],
  },
  {
    title: "Community and Content",
    links: [
      ["/articles", "Sudoku Articles"],
      ["/articles/beginner-sudoku-guide", "Beginner Sudoku Guide"],
      ["/articles/printable-sudoku-with-answers", "Printable Sudoku with Answers"],
      ["/articles/basic-sudoku-strategies", "Basic Sudoku Strategies"],
      ["/articles/teaching-sudoku-to-kids", "Teaching Sudoku to Kids"],
    ],
  },
  {
    title: "About SudokuStudio",
    links: [
      ["/about", "About us"],
      ["/contact", "Contact us"],
      ["/privacy", "Privacy policy"],
      ["/terms", "Terms of use"],
    ],
  },
]

export default function HtmlSitemapPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-950">SudokuStudio Sitemap</h1>
        <p className="mt-4 text-lg text-gray-700">
          Find the main SudokuStudio pages for playing Sudoku, learning the rules,
          reading strategy guides, and finding printable puzzles.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {groups.map((group) => (
            <section key={group.title} className="rounded-lg border p-6">
              <h2 className="text-xl font-semibold text-gray-950">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map(([href, label]) => (
                  <li key={href}>
                    <Link className="text-blue-700 hover:text-blue-900" href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
