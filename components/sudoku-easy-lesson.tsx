"use client"

import { useState } from "react"
import { NumberPad, SudokuBoardGrid } from "@/components/sudoku-board-grid"
import { Button } from "@/components/ui/button"
import type { easyLessonPuzzles } from "@/lib/sudoku-easy-lesson"
import { reasoningCandidates } from "@/lib/sudoku-reasoning"

function firstMove(values: number[]) {
  return reasoningCandidates(values).findIndex((choices) => choices.length === 1)
}

export function SudokuEasyLesson({ puzzles }: { puzzles: ReturnType<typeof easyLessonPuzzles> }) {
  const [index, setIndex] = useState(0)
  const puzzle = puzzles[index]
  const [values, setValues] = useState(puzzles[0].givens)
  const [selected, setSelected] = useState(firstMove(puzzles[0].givens))
  const [hintCell, setHintCell] = useState<number | null>(firstMove(puzzles[0].givens))
  const [checked, setChecked] = useState(false)
  const solved = values.every((value, position) => value === puzzle.answer[position])
  const errors = values.filter((value, position) => value !== 0 && value !== puzzle.answer[position]).length

  function start(next: number) {
    const { givens } = puzzles[next]
    const target = firstMove(givens)
    setIndex(next)
    setValues(givens)
    setSelected(target)
    setHintCell(target)
    setChecked(false)
  }

  function enter(position: number, value: number) {
    if (solved || puzzle.givens[position]) return
    setValues(values.map((digit, cell) => cell === position ? value : digit))
    setHintCell(null)
    setChecked(false)
  }

  function showHint() {
    if (solved) return
    if (errors) {
      setChecked(true)
      return
    }
    const target = firstMove(values)
    setSelected(target)
    setHintCell(target)
    setChecked(false)
  }

  const hintText = hintCell !== null && hintCell >= 0
    ? `Fila ${Math.floor(hintCell / 9) + 1}, columna ${hintCell % 9 + 1}. Mira qué números ya aparecen en su fila, columna y bloque. Solo queda una opción.`
    : ""

  return (
    <section className="space-y-4 rounded-xl border bg-slate-50 p-3 sm:p-6">
      <h2 className="text-xl font-semibold">Tablero {index + 1} de {puzzles.length}</h2>
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,26rem)_1fr]">
        <div className="space-y-3">
          <SudokuBoardGrid values={values} selected={selected} onSelect={setSelected} onInput={enter}
            tone={(cell) => puzzle.givens[cell] ? "given" : checked && values[cell] !== puzzle.answer[cell] ? "error" : "user"}
            label="Tablero de sudoku fácil" cellLabel={(row, column, digit) => `Fila ${row}, columna ${column}: ${digit || "vacía"}`} />
          <NumberPad onPick={(digit) => enter(selected, digit)} disabled={solved} />
        </div>
        <div className="space-y-4">
          <p className="text-sm leading-6 text-slate-700">Selecciona una casilla y elige un número. Usa «Ver pista» cuando te quedes sin ideas.</p>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={showHint} disabled={solved}>Ver pista</Button>
            <Button type="button" variant="outline" onClick={() => setChecked(true)} disabled={solved}>Comprobar</Button>
            <Button type="button" variant="outline" onClick={() => enter(selected, 0)} disabled={solved}>Borrar</Button>
            <Button type="button" variant="outline" onClick={() => start(index)}>Reiniciar</Button>
          </div>
          <p role="status" className="min-h-6 text-sm font-medium text-slate-800">
            {solved
              ? index + 1 === puzzles.length ? "¡Has completado los tres tableros!" : "¡Bien hecho! Puedes pasar al siguiente tablero."
              : checked ? errors ? `Revisa las casillas marcadas. Errores: ${errors}.` : "Los números que has escrito son correctos."
                : hintText}
          </p>
          {solved && <Button type="button" onClick={() => start((index + 1) % puzzles.length)}>
            {index + 1 === puzzles.length ? "Volver al primer tablero" : "Siguiente tablero"}
          </Button>}
        </div>
      </div>
    </section>
  )
}
