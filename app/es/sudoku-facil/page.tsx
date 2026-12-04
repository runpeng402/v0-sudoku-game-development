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
      <section className="max-w-2xl space-y-3 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Cómo resolver un sudoku fácil</h2>
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Busca la fila, columna o caja más completa.</strong> Cuantos más números tenga, menos opciones quedan para cada hueco.</li>
          <li><strong>Anota qué números faltan.</strong> Para cada casilla vacía, tacha los números que ya aparecen en su fila, su columna y su caja 3×3.</li>
          <li><strong>Coloca el número cuando solo quede una opción.</strong> Eso se llama “candidato único” y es la técnica principal de los sudokus fáciles.</li>
          <li><strong>Repite el barrido.</strong> Cada número nuevo elimina opciones en otras casillas, así que vuelve a revisar la zona donde acabas de escribir.</li>
        </ol>
      </section>
      <section className="max-w-2xl space-y-3 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Consejos para principiantes</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>No adivines. Un sudoku bien hecho tiene una sola solución y siempre se puede resolver con lógica.</li>
          <li>Trabaja un número cada vez: elige el 1, mira dónde ya está y busca la única casilla libre en cada caja.</li>
          <li>Usa las pistas si te atascas. Te muestran una casilla donde ya se puede colocar un número.</li>
          <li>Cuando los tableros fáciles te resulten rápidos, prueba el nivel medio en <Link href="/es/play" className="text-blue-700 underline">jugar sudoku gratis</Link>.</li>
        </ul>
      </section>
      <section className="max-w-2xl space-y-4 leading-7 text-slate-700">
        <h2 className="text-xl font-semibold text-slate-950">Preguntas frecuentes</h2>
        <div>
          <h3 className="font-semibold text-slate-950">¿Es gratis jugar?</h3>
          <p>Sí. Todos los tableros son gratis, sin registro y sin descargar ninguna aplicación.</p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-950">¿Qué hace que un sudoku sea fácil?</h3>
          <p>Tiene más números de inicio y se resuelve solo con candidatos únicos y búsquedas sencillas por fila, columna o caja. Los niveles medio y difícil exigen técnicas como pares desnudos o X-Wing.</p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-950">¿Puedo imprimir sudokus fáciles?</h3>
          <p>Sí. En <Link href="/es/printable-sudoku" className="text-blue-700 underline">sudoku imprimible</Link> puedes descargar hojas en PDF con sus soluciones.</p>
        </div>
      </section>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className="font-medium text-blue-700 underline" href="/es/sudoku-rules">Repasar las reglas</Link>
        <Link className="font-medium text-blue-700 underline" href="/es/play">Jugar otros niveles</Link>
        <Link className="font-medium text-blue-700 underline" href="/es/how-to-play-sudoku">Cómo jugar Sudoku</Link>
      </p>
    </main>
  )
}
