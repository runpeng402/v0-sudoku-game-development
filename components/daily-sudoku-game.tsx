"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Brain, Check, Eraser, FileText, Lightbulb, Pencil, Printer, RotateCcw, Share2, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NumberPad, SudokuBoardGrid, findConflicts } from "@/components/sudoku-board-grid"
import { dailyCopy } from "@/lib/daily-copy"
import type { SeoLocale } from "@/lib/seo-locales"
import type { DailyPuzzle } from "@/lib/daily-sudoku"
import type { SudokuDifficulty } from "@/lib/sudoku-generator"

interface Progress {
  values: number[]
  notes: number[][]
  seconds: number
  hints: number
  done: boolean
}

const storageKey = (puzzle: DailyPuzzle) => `sudokustudio:daily:${puzzle.date}:${puzzle.difficulty}`
const digitsOf = (value: string) => [...value].map(Number)
const freshProgress = (puzzle: DailyPuzzle): Progress => ({
  values: digitsOf(puzzle.puzzle),
  notes: Array.from({ length: 81 }, () => []),
  seconds: 0,
  hints: 0,
  done: false,
})

function loadProgress(puzzle: DailyPuzzle): Progress {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey(puzzle)) ?? "null") as Progress | null
    if (saved && Array.isArray(saved.values) && saved.values.length === 81) return saved
  } catch {
    // Corrupt or blocked storage falls back to a fresh board.
  }
  return freshProgress(puzzle)
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`

export function DailySudokuGame({ puzzles, locale = "en" }: { puzzles: DailyPuzzle[]; locale?: SeoLocale }) {
  const copy = dailyCopy[locale]
  const [difficulty, setDifficulty] = useState<SudokuDifficulty>("medium")
  const puzzle = puzzles.find((item) => item.difficulty === difficulty) ?? puzzles[0]
  const givens = useMemo(() => digitsOf(puzzle.puzzle), [puzzle])
  const solution = useMemo(() => digitsOf(puzzle.solution), [puzzle])

  const [progress, setProgress] = useState<Record<string, Progress>>(() =>
    Object.fromEntries(puzzles.map((item) => [item.difficulty, freshProgress(item)])),
  )
  const [loaded, setLoaded] = useState(false)
  const [selected, setSelected] = useState<number | null>(() => {
    const firstEmpty = digitsOf(puzzle.puzzle).findIndex((v) => v === 0)
    return firstEmpty >= 0 ? firstEmpty : 0
  })
  const [notesMode, setNotesMode] = useState(false)
  const [checked, setChecked] = useState<Set<number>>(new Set())
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle")

  const current = progress[difficulty]

  useEffect(() => {
    setProgress(Object.fromEntries(puzzles.map((item) => [item.difficulty, loadProgress(item)])))
    setLoaded(true)
  }, [puzzles])

  useEffect(() => {
    if (!loaded) return
    try {
      for (const item of puzzles) window.localStorage.setItem(storageKey(item), JSON.stringify(progress[item.difficulty]))
    } catch {
      // Private browsing can block storage; the game still works for this visit.
    }
  }, [loaded, progress, puzzles])

  useEffect(() => {
    if (!loaded || current.done) return
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return
      setProgress((all) => ({ ...all, [difficulty]: { ...all[difficulty], seconds: all[difficulty].seconds + 1 } }))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [loaded, current.done, difficulty])

  const update = useCallback(
    (change: (state: Progress) => Progress) => {
      setProgress((all) => {
        const next = change(all[difficulty])
        const done = next.values.every((value, index) => value === solution[index])
        return { ...all, [difficulty]: { ...next, done } }
      })
    },
    [difficulty, solution],
  )

  const conflicts = useMemo(() => findConflicts(current.values), [current.values])

  const input = (index: number, value: number) => {
    if (current.done || givens[index]) return
    setChecked(new Set())
    update((state) => {
      if (notesMode && value) {
        if (state.values[index]) return state
        const notes = state.notes.map((cell, position) =>
          position === index ? (cell.includes(value) ? cell.filter((note) => note !== value) : [...cell, value].sort()) : cell,
        )
        return { ...state, notes }
      }
      const values = state.values.map((old, position) => (position === index ? (old === value ? 0 : value) : old))
      const notes = state.notes.map((cell, position) => (position === index ? [] : cell))
      return { ...state, values, notes }
    })
  }

  const hint = () => {
    if (current.done) return
    const wrongOrEmpty = (index: number) => !givens[index] && current.values[index] !== solution[index]
    const target = selected !== null && wrongOrEmpty(selected) ? selected : current.values.findIndex((_, index) => wrongOrEmpty(index))
    if (target < 0) return
    setSelected(target)
    setChecked(new Set())
    update((state) => ({
      ...state,
      hints: state.hints + 1,
      values: state.values.map((old, index) => (index === target ? solution[target] : old)),
      notes: state.notes.map((cell, index) => (index === target ? [] : cell)),
    }))
  }

  const check = () => {
    setChecked(new Set(current.values.flatMap((value, index) => (value && !givens[index] && value !== solution[index] ? [index] : []))))
  }

  const restart = () => {
    setChecked(new Set())
    const nextFirstEmpty = digitsOf(puzzle.puzzle).findIndex((v) => v === 0)
    setSelected(nextFirstEmpty >= 0 ? nextFirstEmpty : 0)
    setProgress((all) => ({ ...all, [difficulty]: freshProgress(puzzle) }))
  }

  const time = formatTime(current.seconds)
  const hints = current.hints
  const englishTime = `in ${time} ${hints ? `with ${hints} hint${hints === 1 ? "" : "s"}` : "with no hints"}.`
  const result = locale === "zh"
    ? `已完成，用时 ${time}，${hints ? `使用了 ${hints} 次提示` : "未使用提示"}。`
    : locale === "es"
      ? `Resuelto en ${time} ${hints ? `con ${hints} pista${hints === 1 ? "" : "s"}` : "sin pistas"}.`
      : `Solved ${englishTime}`

  const share = async () => {
    const text = locale === "en"
      ? `I solved the ${copy[difficulty]} Daily Sudoku for ${puzzle.date} ${englishTime} https://www.sudokustudio.app/daily-sudoku`
      : `${copy.daily} · ${copy[difficulty]} · ${puzzle.date} — ${result} https://www.sudokustudio.app/${locale}`
    try {
      await navigator.clipboard.writeText(text)
      setShareState("copied")
    } catch {
      setShareState("failed")
    }
  }

  const filled = current.values.filter(Boolean).length
  const remaining = 81 - filled

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,460px)_1fr] lg:items-start">
      <div className="space-y-4">
        <div role="tablist" aria-label={copy.difficulty} className="mx-auto flex max-w-[460px] gap-2 print:hidden">
          {puzzles.map((item) => {
            const state = progress[item.difficulty]
            return (
              <button
                key={item.difficulty}
                type="button"
                role="tab"
                aria-selected={item.difficulty === difficulty}
                onClick={() => {
                  setDifficulty(item.difficulty)
                  const nextFirstEmpty = digitsOf(item.puzzle).findIndex((v) => v === 0)
                  setSelected(nextFirstEmpty >= 0 ? nextFirstEmpty : 0)
                  setChecked(new Set())
                  setShareState("idle")
                }}
                className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 aria-selected:border-blue-700 aria-selected:bg-blue-700 aria-selected:text-white"
              >
                {copy[item.difficulty]}
                {state.done ? " ✓" : ""}
              </button>
            )
          })}
        </div>

        <div className="mx-auto flex max-w-[460px] items-center justify-between text-sm text-slate-600">
          <span>
            {copy[difficulty]} · {locale === "zh" ? `还剩 ${remaining} 格` : locale === "es"
              ? remaining === 1 ? "Falta 1 casilla" : `Faltan ${remaining} casillas`
              : remaining === 1 ? "1 square left" : `${remaining} squares left`}
          </span>
          <span aria-label={copy.time} className="font-mono text-base text-slate-900 print:hidden">
            {formatTime(current.seconds)}
          </span>
        </div>

        <SudokuBoardGrid
          cellLabel={locale === "en" ? undefined : (row, col, value) => {
            const notes = current.notes?.[(row - 1) * 9 + col - 1]?.join(" ")
            return locale === "zh"
              ? `第 ${row} 行第 ${col} 列，${value || (notes ? "笔记 " + notes : "空格")}`
              : `Fila ${row}, columna ${col}: ${value || (notes ? "notas " + notes : "vacía")}`
          }}
          label={`${copy.daily}, ${copy[difficulty]}`}
          values={current.values}
          notes={current.notes}
          selected={selected}
          onSelect={setSelected}
          onInput={input}
          tone={(index) =>
            givens[index] ? "given" : checked.has(index) || conflicts.has(index) ? "error" : current.done ? "solved" : "user"
          }
        />

        <div className="print:hidden">
          <NumberPad onPick={(value) => selected !== null && input(selected, value)} disabled={selected === null || current.done} />
        </div>

        <div className="mx-auto flex max-w-[460px] flex-wrap gap-2 print:hidden">
          <Button variant={notesMode ? "default" : "outline"} size="sm" aria-pressed={notesMode} onClick={() => setNotesMode((on) => !on)}>
            <Pencil className="mr-1 h-4 w-4" />
            {notesMode ? copy.on : copy.off}
          </Button>
          <Button variant="outline" size="sm" onClick={() => selected !== null && input(selected, 0)} disabled={current.done}>
            <Eraser className="mr-1 h-4 w-4" />
            {copy.erase}
          </Button>
          <Button variant="outline" size="sm" onClick={check} disabled={current.done}>
            <Check className="mr-1 h-4 w-4" />
            {copy.check}
          </Button>
          <Button variant="outline" size="sm" onClick={hint} disabled={current.done}>
            <Lightbulb className="mr-1 h-4 w-4" />
            {copy.hint}
          </Button>
          <Button variant="outline" size="sm" onClick={restart}>
            <RotateCcw className="mr-1 h-4 w-4" />
            {copy.restart}
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="mr-1 h-4 w-4" />
            {copy.print}
          </Button>
        </div>
      </div>

      <div className="space-y-4 print:hidden" aria-live="polite">
        {current.done ? (
          <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-5">
            <p className="text-lg font-semibold text-emerald-900">
              {result}
            </p>
            <p className="mt-2 text-sm text-emerald-900">{copy.next}</p>
            <Button className="mt-4" size="sm" onClick={share}>
              <Share2 className="mr-1 h-4 w-4" />
              {shareState === "copied" ? copy.copied : copy.share}
            </Button>
            {shareState === "failed" && <p className="mt-2 text-sm text-red-700">{copy.blocked}</p>}
          </div>
        ) : checked.size ? (
          <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {locale === "zh" ? `有 ${checked.size} 格填错了，已用红色标出。` : locale === "es"
              ? checked.size === 1 ? "Hay un error marcado en rojo." : `Hay ${checked.size} errores marcados en rojo.`
              : `${checked.size} square${checked.size === 1 ? " is" : "s are"} wrong, marked in red.`}
          </p>
        ) : current.values.length && filled === 81 ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            {copy.full}
          </p>
        ) : (
          <p className="rounded-lg border bg-slate-50 p-3.5 text-sm leading-6 text-slate-700">
            {locale === "zh" ? (
              <><strong>快速操作：</strong>选中空格，用键盘或下方数字键输入 <strong>1–9</strong>。开启<strong>笔记</strong>可标记候选数，点击<strong>提示</strong>可填入一格答案。</>
            ) : locale === "es" ? (
              <><strong>Controles rápidos:</strong> Selecciona una casilla vacía y escribe un número del <strong>1 al 9</strong> o usa el teclado de abajo. Activa <strong>Notas</strong> para anotar candidatos o pulsa <strong>Pista</strong> para revelar una cifra.</>
            ) : (
              <><strong>Quick controls:</strong> Click any empty square and type <strong>1–9</strong> (or tap the number pad below). Toggle <strong>Notes</strong> to pencil in candidates, or press <strong>{copy.hint}</strong> to reveal a cell.</>
            )}
          </p>
        )}

        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">{copy.tools}</h3>
          <div className="mt-3 grid gap-2.5 text-sm">
            <Link
              href="/sudoku-solver"
              className="flex items-start gap-2.5 rounded-md border border-blue-100 bg-blue-50/60 p-2.5 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <Wand2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <div>
                <span className="font-semibold text-blue-950">{copy.solver}</span>
                <span className="mt-0.5 block text-xs text-slate-600">
                  {copy.solverBody}
                </span>
              </div>
            </Link>

            <Link
              href="/sudoku-practice"
              className="flex items-start gap-2.5 rounded-md border border-slate-200 p-2.5 transition hover:border-blue-300 hover:bg-slate-50"
            >
              <Brain className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <div>
                <span className="font-semibold text-slate-900">{copy.training}</span>
                <span className="mt-0.5 block text-xs text-slate-600">
                  {copy.trainingBody}
                </span>
              </div>
            </Link>

            <div className="rounded-md border border-slate-200 p-2.5">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <FileText className="h-4 w-4 text-blue-700" />
                <span>{copy.pdf}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                <Link href="/printable-sudoku/4-per-page" className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                  {copy.four}
                </Link>
                <Link href="/printable-sudoku/large-print" className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                  {copy.large}
                </Link>
                <Link href="/printable-sudoku/for-kids-4x4" className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                  {copy.kids4}
                </Link>
                <Link href="/printable-sudoku/6x6-for-kids" className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                  {copy.kids6}
                </Link>
                <Link href="/word-sudoku" className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                  {copy.word}
                </Link>
                <Link href="/159-sudoku-rule" className="rounded bg-slate-100 px-2 py-1 font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                  {copy.quiz}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
