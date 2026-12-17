"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import puzzles from "@/lib/word-sudoku-puzzles.json"

export function WordSudokuGame() {
  const [puzzleIndex, setPuzzleIndex] = useState(0)
  const puzzle = puzzles[puzzleIndex]
  const [entries, setEntries] = useState(puzzles[0].givens)
  const [active, setActive] = useState(puzzles[0].givens.indexOf("0"))
  const [checked, setChecked] = useState(false)
  const [message, setMessage] = useState("")
  const solved = entries === puzzle.solution
  const letters = [...puzzle.alphabet].sort()
  const firstRowWord = [...puzzle.solution.slice(0, 9)].map((digit) => puzzle.alphabet[Number(digit) - 1]).join("")

  function start(index: number) {
    const givens = puzzles[index].givens
    setPuzzleIndex(index)
    setEntries(givens)
    setActive(givens.indexOf("0"))
    setChecked(false)
    setMessage("")
  }

  function write(index: number, letter: string) {
    if (puzzle.givens[index] !== "0" || solved) return
    const digit = letter ? puzzle.alphabet.indexOf(letter.toUpperCase()) + 1 : 0
    if (letter && !digit) {
      setMessage(`Choose a letter from this puzzle: ${letters.join(", ")}.`)
      return
    }
    setEntries(entries.slice(0, index) + digit + entries.slice(index + 1))
    setChecked(false)
    setMessage("")
  }

  function check() {
    const errors = [...entries].filter((digit, index) => digit !== "0" && digit !== puzzle.solution[index]).length
    const empty = [...entries].filter((digit) => digit === "0").length
    setChecked(true)
    setMessage(errors ? `Review the ${errors} marked ${errors === 1 ? "cell" : "cells"}.` : `Every letter entered fits. Empty cells remaining: ${empty}.`)
  }

  return (
    <section className="space-y-4 rounded-xl border bg-slate-50 p-3 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Play Word Sudoku</h2>
        <div className="flex items-center gap-2">
          <label htmlFor="word-puzzle">Puzzle</label>
          <select id="word-puzzle" className="rounded-md border bg-white px-2 py-2" value={puzzleIndex}
            onChange={(event) => start(Number(event.target.value))}>
            {puzzles.map(({ givens }, index) => <option key={givens} value={index}>{index + 1}</option>)}
          </select>
        </div>
      </div>
      <div className="grid items-start gap-5 sm:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
        <table className="w-full table-fixed border-collapse border-2 border-slate-800 text-center text-sm sm:text-lg">
          <caption className="sr-only">Word Sudoku puzzle. The first row reveals the word.</caption>
          <tbody>
            {Array.from({ length: 9 }, (_, row) => (
              <tr key={row}>
                {Array.from({ length: 9 }, (_, column) => {
                  const index = row * 9 + column
                  const given = puzzle.givens[index] !== "0"
                  const digit = entries[index]
                  const value = puzzle.alphabet[Number(digit) - 1] ?? ""
                  const wrong = checked && digit !== "0" && digit !== puzzle.solution[index]
                  const background = wrong ? "bg-red-100" : active === index ? "bg-blue-200" : row === 0 ? "bg-blue-50" : given ? "bg-slate-100" : "bg-white"
                  return (
                    <td key={column} className={`border border-slate-300 p-0 ${background} ${column % 3 === 2 ? "border-r-2 border-r-slate-800" : ""} ${row % 3 === 2 ? "border-b-2 border-b-slate-800" : ""}`}>
                      {given ? <span className="grid aspect-square place-items-center font-bold">{value}</span> : (
                        <input
                          type="text"
                          autoComplete="off"
                          autoCapitalize="characters"
                          spellCheck={false}
                          inputMode="none"
                          aria-label={`Row ${row + 1}, column ${column + 1}`}
                          aria-invalid={wrong || undefined}
                          className="aspect-square w-full min-w-0 cursor-pointer rounded-none bg-transparent p-0 text-center text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700"
                          value={value}
                          readOnly={solved}
                          onFocus={(event) => {
                            setActive(index)
                            event.target.select()
                          }}
                          onKeyDown={(event) => {
                            if (solved) return
                            if (event.key === "Backspace" || event.key === "Delete") {
                              event.preventDefault()
                              write(index, "")
                            } else if (/^[a-zA-Z]$/.test(event.key)) {
                              event.preventDefault()
                              write(index, event.key)
                            }
                          }}
                          onChange={(event) => write(index, event.target.value.slice(-1))}
                        />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="space-y-3">
          <p className="text-sm text-slate-700">Select an empty cell, then type or choose a letter.</p>
          <div role="group" aria-label="Puzzle letters" className="grid grid-cols-3 gap-2">
            {letters.map((letter) => <Button key={letter} type="button" variant="outline" className="px-0" disabled={solved}
              onClick={() => write(active, letter)}>{letter}</Button>)}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" type="button" disabled={solved} onClick={() => write(active, "")}>Erase</Button>
            <Button variant="outline" type="button" disabled={solved} onClick={check}>Check puzzle</Button>
            <Button variant="outline" type="button" onClick={() => start(puzzleIndex)}>Reset</Button>
          </div>
          <p role="status" className="min-h-6 text-sm font-medium text-slate-800">
            {solved ? `Puzzle complete. The word is ${firstRowWord}!` : message}
          </p>
          {solved && <Button type="button" onClick={() => start((puzzleIndex + 1) % puzzles.length)}>Next puzzle</Button>}
        </div>
      </div>
    </section>
  )
}
