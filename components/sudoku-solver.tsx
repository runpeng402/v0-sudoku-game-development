"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Lightbulb, Sparkles, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NumberPad, SudokuBoardGrid, findConflicts } from "@/components/sudoku-board-grid"
import { solveSudoku } from "@/lib/sudoku-generator"
import {
  findCourseDeductions,
  hiddenSingleArea,
  reasoningCandidates,
  type CourseTechnique,
} from "@/lib/sudoku-reasoning"

const examplePuzzle = "530070000600195000098000060800060003400803001700020006060000280000419005000080079"
const presetBoards: Array<{ name: string; tag: string; grid: string }> = [
  {
    name: "Hidden Single Stuck Board",
    tag: "Beginner",
    grid: "530070000600195000098000060800060003400803001700020006060000280000419005000080079",
  },
  {
    name: "Naked Pair / Locked Candidates",
    tag: "Intermediate",
    grid: "000260701680070090190004500820100040004602900050003028009300074040050036703018000",
  },
  {
    name: "Hard Newspaper Grid (X-Wing / Wing)",
    tag: "Hard",
    grid: "000000907000420180000705026100904000050000040000507009920108000034059000507000000",
  },
]
const empty = () => Array<number>(81).fill(0)

const coordLabel = (index: number) => `R${Math.floor(index / 9) + 1}C${(index % 9) + 1}`

interface LogicalStepExplanation {
  techniqueName: string
  techniqueSlug: string
  actionKind: "fill" | "eliminate"
  target: number
  digit: number
  evidence: number[]
  summary: string
  whyText: string
}

const TECHNIQUE_ORDER: Array<{
  key: CourseTechnique
  name: string
  slug: string
  actionKind: "fill" | "eliminate"
}> = [
  { key: "single", name: "Naked Single", slug: "naked-single", actionKind: "fill" },
  { key: "hidden", name: "Hidden Single", slug: "hidden-single", actionKind: "fill" },
  { key: "locked", name: "Locked Candidates", slug: "locked-candidates", actionKind: "eliminate" },
  { key: "pair", name: "Naked Pair", slug: "naked-pairs", actionKind: "eliminate" },
  { key: "triple", name: "Naked Triple", slug: "naked-pairs", actionKind: "eliminate" },
  { key: "hidden-set", name: "Hidden Pair / Triple", slug: "hidden-single", actionKind: "eliminate" },
  { key: "x-wing", name: "X-Wing", slug: "x-wing", actionKind: "eliminate" },
  { key: "wing", name: "XY-Wing", slug: "xy-wing", actionKind: "eliminate" },
]

function explainNextLogicalMove(
  board: number[],
  removedMask: Array<Set<number>>,
): { marks: number[][]; step: LogicalStepExplanation | null } {
  const rawMarks = reasoningCandidates(board)
  const marks = rawMarks.map((cellMarks, idx) =>
    removedMask[idx]?.size ? cellMarks.filter((d) => !removedMask[idx].has(d)) : cellMarks,
  )
  for (const tech of TECHNIQUE_ORDER) {
    const deductions = findCourseDeductions(marks, tech.key)
    if (!deductions.length) continue
    const d = deductions[0]
    const targetCoord = coordLabel(d.target)
    const evidenceCoords = d.evidence.map(coordLabel).join(", ")
    if (tech.key === "single") {
      return {
        marks,
        step: {
          techniqueName: tech.name,
          techniqueSlug: tech.slug,
          actionKind: "fill",
          target: d.target,
          digit: d.digit,
          evidence: d.evidence,
          summary: `Place ${d.digit} in ${targetCoord} (${tech.name})`,
          whyText: `Every other digit (1–9 except ${d.digit}) already appears in ${targetCoord}'s row, column, or 3×3 box, leaving ${d.digit} as the only possible candidate.`,
        },
      }
    }
    if (tech.key === "hidden") {
      const area = hiddenSingleArea(marks, d)
      return {
        marks,
        step: {
          techniqueName: tech.name,
          techniqueSlug: tech.slug,
          actionKind: "fill",
          target: d.target,
          digit: d.digit,
          evidence: d.evidence,
          summary: `Place ${d.digit} in ${targetCoord} (${tech.name} in ${area.label})`,
          whyText: `In ${area.label}, no other empty square can hold ${d.digit} without conflicting with existing clues. Therefore ${targetCoord} must be ${d.digit}.`,
        },
      }
    }
    return {
      marks,
      step: {
        techniqueName: tech.name,
        techniqueSlug: tech.slug,
        actionKind: "eliminate",
        target: d.target,
        digit: d.digit,
        evidence: d.evidence,
        summary: `Eliminate candidate ${d.digit} from ${targetCoord} (${tech.name})`,
        whyText: `The pattern across ${evidenceCoords} locks candidate ${d.digit}, which rules out ${d.digit} from ${targetCoord}.`,
      },
    }
  }
  return { marks, step: null }
}

type Status =
  | { kind: "idle" | "solved" | "multiple" | "unsolvable" | "conflict" | "tooFew" | "importError" }
  | { kind: "revealed"; row: number; col: number; value: number }
  | { kind: "eliminated"; row: number; col: number; value: number; technique: string }

const messages: Record<Exclude<Status["kind"], "revealed" | "eliminated">, { label: string; text: string; tone: string }> = {
  idle: {
    label: "READY TO SOLVE",
    text: "Click any square on the left 9×9 grid (or use the preset buttons below) to enter clues, then press Explain Next Step or Solve All.",
    tone: "border-slate-200 bg-slate-100 text-slate-700",
  },
  solved: {
    label: "UNIQUE SOLUTION FOUND",
    text: "Solved. This puzzle has exactly one solution, shown in green on the grid.",
    tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  multiple: {
    label: "MULTIPLE SOLUTIONS",
    text: "This puzzle has more than one solution, so it is not a proper Sudoku. One possible solution is shown in green.",
    tone: "border-amber-200 bg-amber-50 text-amber-800",
  },
  unsolvable: {
    label: "NO SOLUTION",
    text: "No solution exists. Check that every given number was entered in the right square.",
    tone: "border-red-200 bg-red-50 text-red-700",
  },
  conflict: {
    label: "DUPLICATE CLUES",
    text: "Some numbers repeat in a row, column or box. Fix the squares marked in red on the grid first.",
    tone: "border-red-200 bg-red-50 text-red-700",
  },
  tooFew: {
    label: "NEED MORE CLUES",
    text: "Enter at least 17 given numbers on the grid (or click a preset board below). No proper 9×9 Sudoku has fewer than 17 clues.",
    tone: "border-amber-200 bg-amber-50 text-amber-800",
  },
  importError: {
    label: "INVALID PASTE FORMAT",
    text: "Paste 81 characters (digits 1-9, and 0 or . for empty squares) in the box below.",
    tone: "border-red-200 bg-red-50 text-red-700",
  },
}

const toRows = (cells: number[]) => Array.from({ length: 9 }, (_, row) => cells.slice(row * 9, row * 9 + 9).map((value) => value || null))
const emptyRemovedMask = () => Array.from({ length: 81 }, () => new Set<number>())

export function SudokuSolver() {
  const [givens, setGivens] = useState<number[]>(() => [...examplePuzzle].map(Number))
  const [solution, setSolution] = useState<number[] | null>(null)
  const [revealed, setRevealed] = useState<number[]>(empty)
  const [removedCandidates, setRemovedCandidates] = useState<Array<Set<number>>>(emptyRemovedMask)
  const [selected, setSelected] = useState<number | null>(2)
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const [importText, setImportText] = useState(examplePuzzle)
  const [showCandidates, setShowCandidates] = useState(false)
  const [stepExplanation, setStepExplanation] = useState<LogicalStepExplanation | null>(null)

  const conflicts = useMemo(() => findConflicts(givens), [givens])
  const activeBoard = useMemo(
    () => solution ?? givens.map((value, index) => value || revealed[index]),
    [givens, revealed, solution],
  )
  const candidateNotes = useMemo(() => {
    if (!showCandidates || solution) return undefined
    const raw = reasoningCandidates(activeBoard)
    return raw.map((cellMarks, idx) =>
      removedCandidates[idx]?.size ? cellMarks.filter((d) => !removedCandidates[idx].has(d)) : cellMarks,
    )
  }, [activeBoard, removedCandidates, showCandidates, solution])
  const display = activeBoard

  const resetResult = () => {
    setSolution(null)
    setRevealed(empty())
    setRemovedCandidates(emptyRemovedMask())
    setStepExplanation(null)
    setStatus({ kind: "idle" })
  }

  const setCell = (index: number, value: number) => {
    setGivens((current) => current.map((old, position) => (position === index ? value : old)))
    resetResult()
  }

  type Outcome = { kind: "solved" | "multiple"; solution: number[] } | { kind: "conflict" | "tooFew" | "unsolvable" }

  const solveCurrent = (): Outcome => {
    if (conflicts.size) return { kind: "conflict" }
    if (givens.filter(Boolean).length < 17) return { kind: "tooFew" }
    const result = solveSudoku(toRows(givens))
    if (result.status === "solved" || result.status === "multiple") {
      return { kind: result.status, solution: result.solution.flat() }
    }
    return { kind: result.status === "invalid" ? "conflict" : "unsolvable" }
  }

  const handleSolve = () => {
    const result = solveCurrent()
    setStatus({ kind: result.kind })
    setSolution("solution" in result ? result.solution : null)
  }

  const handleReveal = () => {
    const result = solveCurrent()
    if (!("solution" in result)) {
      setStatus({ kind: result.kind })
      return
    }
    const preferred = selected !== null && !givens[selected] && !revealed[selected] ? selected : -1
    const target = preferred >= 0 ? preferred : givens.findIndex((value, index) => !value && !revealed[index])
    if (target < 0) {
      setStatus({ kind: result.kind })
      setSolution(result.solution)
      return
    }
    setRevealed((current) => current.map((old, index) => (index === target ? result.solution[target] : old)))
    setSelected(target)
    setStatus({ kind: "revealed", row: Math.floor(target / 9) + 1, col: (target % 9) + 1, value: result.solution[target] })
  }

  const handleExplainNextStep = () => {
    const result = solveCurrent()
    if (!("solution" in result)) {
      setStepExplanation(null)
      setStatus({ kind: result.kind })
      return
    }
    const { step } = explainNextLogicalMove(activeBoard, removedCandidates)
    if (step) {
      setStepExplanation(step)
      setSelected(step.target)
      if (step.actionKind === "fill") {
        setRevealed((current) => current.map((old, index) => (index === step.target ? step.digit : old)))
        setStatus({
          kind: "revealed",
          row: Math.floor(step.target / 9) + 1,
          col: (step.target % 9) + 1,
          value: step.digit,
        })
      } else {
        setShowCandidates(true)
        setRemovedCandidates((current) =>
          current.map((set, index) => {
            if (index !== step.target) return set
            const next = new Set(set)
            next.add(step.digit)
            return next
          }),
        )
        setStatus({
          kind: "eliminated",
          row: Math.floor(step.target / 9) + 1,
          col: (step.target % 9) + 1,
          value: step.digit,
          technique: step.techniqueName,
        })
      }
      return
    }
    handleReveal()
  }

  const handleImport = () => {
    const compact = importText.replace(/\s/g, "")
    if (!/^[0-9.]{81}$/.test(compact)) {
      setStatus({ kind: "importError" })
      return
    }
    setGivens([...compact].map((char) => (char === "." ? 0 : Number(char))))
    resetResult()
  }

  const handleImportTextChange = (raw: string) => {
    setImportText(raw)
    const compact = raw.replace(/\s/g, "")
    if (/^[0-9.]{81}$/.test(compact)) {
      setGivens([...compact].map((char) => (char === "." ? 0 : Number(char))))
      resetResult()
    }
  }

  const loadExample = () => {
    setGivens([...examplePuzzle].map(Number))
    setImportText(examplePuzzle)
    resetResult()
  }

  const clearAll = () => {
    setGivens(empty())
    setImportText("")
    resetResult()
  }

  const message =
    status.kind === "revealed"
      ? {
          label: "SQUARE REVEALED",
          text: `Row ${status.row}, column ${status.col} is ${status.value}. Press Explain Next Step again for the next move.`,
          tone: "border-emerald-200 bg-emerald-50 text-emerald-800",
        }
      : status.kind === "eliminated"
        ? {
            label: "CANDIDATE ELIMINATED",
            text: `Removed candidate ${status.value} from row ${status.row}, column ${status.col} via ${status.technique}. Press Explain Next Step again to continue.`,
            tone: "border-blue-200 bg-blue-50 text-blue-900",
          }
        : messages[status.kind]

  const clueCount = givens.filter(Boolean).length

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,460px)_1fr] lg:items-start">
      <div className="space-y-4">
        <div className="mx-auto flex max-w-[460px] items-center justify-between text-xs font-medium text-slate-600">
          <span>
            Selected: <strong className="text-slate-900">{selected !== null ? coordLabel(selected) : "None"}</strong> (click any square &amp; type 1–9)
          </span>
          <span>{clueCount} clues entered</span>
        </div>
        <SudokuBoardGrid
          label="Sudoku solver grid"
          values={display}
          notes={candidateNotes}
          selected={selected}
          onSelect={setSelected}
          onInput={setCell}
          tone={(index) => (conflicts.has(index) ? "error" : givens[index] ? "given" : "solved")}
        />
        <NumberPad onPick={(value) => selected !== null && setCell(selected, value)} disabled={selected === null} />
        <div className="mx-auto flex max-w-[460px] flex-wrap gap-2">
          <Button onClick={handleExplainNextStep} className="bg-blue-700 hover:bg-blue-800">
            <Lightbulb className="mr-1.5 h-4 w-4" />
            Explain Next Step
          </Button>
          <Button variant="secondary" onClick={handleSolve}>
            <Wand2 className="mr-1.5 h-4 w-4" />
            Solve All
          </Button>
          <Button variant="outline" onClick={() => setShowCandidates((prev) => !prev)}>
            <Sparkles className="mr-1.5 h-4 w-4" />
            {showCandidates ? "Hide Candidates" : "Show Candidates"}
          </Button>
          <Button variant="outline" onClick={handleReveal}>
            Reveal 1 Square
          </Button>
          <Button variant="outline" onClick={() => selected !== null && setCell(selected, 0)}>
            Erase
          </Button>
          <Button variant="outline" onClick={clearAll}>
            Clear Empty
          </Button>
        </div>
      </div>

      <div className="space-y-5">
        <div role="status" aria-live="polite" className={`rounded-lg border px-4 py-3 text-sm leading-6 ${message.tone}`}>
          <span className="mr-2 inline-block rounded bg-white/80 px-1.5 py-0.5 text-[11px] font-bold tracking-wide">
            {message.label}
          </span>
          <span>{message.text}</span>
        </div>

        {stepExplanation && (
          <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-4 text-sm leading-6 text-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded bg-blue-700 px-2 py-0.5 text-xs font-semibold text-white">
                Next Step Technique: {stepExplanation.techniqueName}
              </span>
              <Link
                href={`/strategies/${stepExplanation.techniqueSlug}`}
                className="text-xs font-medium text-blue-700 underline hover:text-blue-900"
              >
                How {stepExplanation.techniqueName} works →
              </Link>
            </div>
            <p className="mt-2 font-semibold text-slate-950">{stepExplanation.summary}</p>
            <p className="mt-1 text-slate-700">{stepExplanation.whyText}</p>
            <div className="mt-3 border-t border-blue-200 pt-2.5 text-xs text-slate-700">
              Want to spot <strong className="font-semibold">{stepExplanation.techniqueName}</strong> without a solver?{" "}
              <Link href="/sudoku-practice" className="font-semibold text-blue-700 underline hover:text-blue-900">
                Practice 9 free interactive drills in our 90-Board Logic Training Pack →
              </Link>
            </div>
          </div>
        )}
        <div className="rounded-lg border bg-white p-4">
          <label htmlFor="sudoku-import" className="text-sm font-semibold text-slate-900">
            Paste a puzzle
          </label>
          <p className="mt-1 text-sm text-slate-600">81 characters, row by row. Use 0 or . for empty squares.</p>
          <textarea
            id="sudoku-import"
            value={importText}
            onChange={(event) => handleImportTextChange(event.target.value)}
            rows={3}
            spellCheck={false}
            className="mt-3 w-full rounded border border-slate-300 p-2 font-mono text-sm"
            placeholder="530070000600195000098000060..."
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={handleImport}>
              Load pasted puzzle
            </Button>
            <Button variant="outline" size="sm" onClick={loadExample}>
              Load an example
            </Button>
          </div>
          <div className="mt-4 border-t pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Or test a stuck board preset in 1 click:
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {presetBoards.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setGivens([...preset.grid].map(Number))
                    setImportText(preset.grid)
                    resetResult()
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-left text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                >
                  {preset.name} <span className="text-slate-400">({preset.tag})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
