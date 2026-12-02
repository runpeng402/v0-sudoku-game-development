import type { Metadata } from "next"
import Link from "next/link"
import { SudokuEasyLesson } from "@/components/sudoku-easy-lesson"
import { easyLessonPuzzles } from "@/lib/sudoku-easy-lesson"

export const metadata: Metadata = {
  title: "Sudoku fácil gratis con pistas para empezar | SudokuStudio",
  description: "Juega gratis a tres sudokus fáciles sin registro. Empieza con una casilla marcada, pide pistas y avanza a tableros con más huecos.",
  alternates: { canonical: "/es/sudoku-facil" },
}

export default function SudokuFacilPage() {
  return (
    <main lang="es" className="mx-auto max-w-4xl space-y-7 px-4 py-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Sudoku fácil gratis</h1>
        <p className="max-w-2xl leading-7 text-slate-700">Practica con tres tableros. En cada uno verás una primera casilla marcada. Los tableros siguientes tienen más huecos, pero siempre podrás resolverlos buscando casillas con una sola opción.</p>
      </header>
      <SudokuEasyLesson puzzles={easyLessonPuzzles()} />
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className="font-medium text-blue-700 underline" href="/es/sudoku-rules">Repasar las reglas</Link>
        <Link className="font-medium text-blue-700 underline" href="/es/play">Jugar otros niveles</Link>
      </p>
    </main>
  )
}
