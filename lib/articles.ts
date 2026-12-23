import { siteUrl } from "@/lib/seo-locales"

export type ArticleSection = {
  heading: string
  body: string[]
  bullets?: string[]
}

export type ArticleLink = {
  href: string
  label: string
}

export type SudokuArticle = {
  slug: string
  title: string
  description: string
  category: string
  readTime: string
  datePublished: string
  dateModified: string
  sections: ArticleSection[]
  relatedLinks: ArticleLink[]
}

export const articles: SudokuArticle[] = [
  {
    slug: "basic-sudoku-strategies",
    title: "Basic Sudoku Strategies Before Advanced Techniques",
    description:
      "Learn the beginner-friendly Sudoku strategies that should come before X-Wing, Swordfish, and other advanced solving patterns.",
    category: "Strategy",
    readTime: "8 min read",
    datePublished: "2026-05-12",
    dateModified: "2026-05-12",
    sections: [
      {
        heading: "Master scanning before advanced patterns",
        body: [
          "Advanced names like X-Wing and Swordfish are useful later, but most beginner and medium Sudoku puzzles can be solved with careful scanning and candidate elimination.",
          "If you skip the basics, advanced techniques feel like memorized tricks instead of logical extensions.",
        ],
      },
      {
        heading: "Naked singles",
        body: [
          "A naked single happens when a cell has only one possible number left. This is the safest move in Sudoku because the row, column, and box already rule out every other number.",
        ],
      },
      {
        heading: "Hidden singles",
        body: [
          "A hidden single happens when a number has only one possible position inside a row, column, or box. The cell may appear to have several candidates, but the unit itself gives the answer.",
        ],
      },
      {
        heading: "Candidate cleanup",
        body: [
          "After every confirmed placement, remove that number from notes in the same row, column, and box. Many puzzles become easier simply because the notes stay accurate.",
        ],
        bullets: [
          "Update notes after every solved cell.",
          "Scan one 3x3 box at a time.",
          "Avoid long chains until basic candidates are clean.",
          "Use hints as a learning tool, not as a replacement for checking.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/strategies", label: "Explore more Sudoku strategies" },
      { href: "/how-to-play-sudoku", label: "Return to the beginner guide" },
      { href: "/play", label: "Practice strategies online" },
    ],
  },
  {
    slug: "teaching-sudoku-to-kids",
    title: "Teaching Sudoku to Kids: Simple Ways to Build Logic Skills",
    description:
      "A parent and teacher friendly guide to introducing Sudoku with smaller grids, patient rules practice, and printable worksheets.",
    category: "Education",
    readTime: "6 min read",
    datePublished: "2026-05-12",
    dateModified: "2026-05-12",
    sections: [
      {
        heading: "Start smaller than 9x9",
        body: [
          "Children can learn the idea of Sudoku before they are ready for a full 9x9 grid. A 4x4 puzzle with numbers 1 to 4 teaches the same rule pattern with less visual load.",
          "Once the child understands that rows, columns, and boxes cannot repeat, a 9x9 grid becomes much less intimidating.",
        ],
      },
      {
        heading: "Teach rules through questions",
        body: [
          "Instead of saying the answer, ask simple checking questions: Is this number already in the row? Is it already in the column? Is it already in the box?",
          "This keeps the focus on reasoning rather than speed.",
        ],
      },
      {
        heading: "Use printed puzzles for classrooms",
        body: [
          "Printable Sudoku sheets are useful in classrooms because every student can mark notes at their own pace. Easy and large-print sheets are usually the best starting point.",
        ],
      },
      {
        heading: "Keep the first wins small",
        body: [
          "A child does not need to finish a whole puzzle on the first try. Solving one row, one box, or one clear cell is enough to build confidence.",
        ],
        bullets: [
          "Use easy puzzles with many given numbers.",
          "Celebrate correct reasoning, not just finished grids.",
          "Keep sessions short.",
          "Move to harder puzzles only after the rules feel natural.",
        ],
      },
    ],
    relatedLinks: [
      { href: "/printable-sudoku", label: "Print easy Sudoku worksheets" },
      { href: "/sudoku-rules", label: "Use the rule diagram" },
      { href: "/how-to-play-sudoku", label: "Show a step-by-step example" },
    ],
  },
]

export const articleRedirects: Record<string, string> = {
  "beginner-guide": "/how-to-play-sudoku",
  "printable-puzzles": "/printable-sudoku/with-answers",
  "advanced-techniques": "/articles/basic-sudoku-strategies",
  "teaching-sudoku": "/articles/teaching-sudoku-to-kids",
  "sudoku-variants-guide": "/variants",
  "sudoku-history": "/articles",
  "mental-benefits": "/articles",
  "speed-solving": "/articles",
  "puzzle-creation": "/articles",
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function articleUrl(slug: string) {
  return `${siteUrl}/articles/${slug}`
}
