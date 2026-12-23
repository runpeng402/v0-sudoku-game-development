import Link from "next/link"
import { Brain, CalendarDays, Play, Wand2 } from "lucide-react"

const tools = [
  {
    href: "/play",
    label: "Play Free Online Sudoku (Teaching Mode)",
    icon: Play,
  },
  {
    href: "/daily-sudoku",
    label: "Try Today's Daily Sudoku",
    icon: CalendarDays,
  },
  {
    href: "/sudoku-solver",
    label: "Stuck on a Puzzle? Step-by-Step Solver",
    icon: Wand2,
  },
]

interface ToolCtaProps {
  /** Adds a link to technique practice exercises (used on strategy articles). */
  showPractice?: boolean
}

export function ToolCta({ showPractice = false }: ToolCtaProps) {
  const items = showPractice
    ? [...tools, { href: "/sudoku-practice", label: "Practice One Technique at a Time", icon: Brain }]
    : tools

  return (
    <section aria-label="Practice with SudokuStudio tools" className="border-y bg-blue-50/60 px-4 py-4 print:hidden">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center">
        <p className="shrink-0 text-xs font-semibold uppercase tracking-wide text-blue-700">Practice now</p>
        <div className={showPractice ? "grid flex-1 gap-2 sm:grid-cols-2 lg:grid-cols-4" : "grid flex-1 gap-2 sm:grid-cols-3"}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-medium text-blue-800 shadow-sm transition hover:border-blue-400 hover:bg-blue-50"
            >
              <item.icon aria-hidden="true" className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
