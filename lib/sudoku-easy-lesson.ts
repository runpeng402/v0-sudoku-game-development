import { createSeededRandom, generateSudokuPuzzle } from "@/lib/sudoku-generator"
import { reasoningCandidates } from "@/lib/sudoku-reasoning"

export function easyLessonPuzzles() {
  return [18, 26, 34].map((blankCount) => {
    const { puzzle, solution } = generateSudokuPuzzle("easy", createSeededRandom(`facil-lesson-${blankCount}`))
    const answer = solution.flat()
    const givens = [...answer]
    let blanks = 0
    for (const [index, digit] of puzzle.flat().entries()) {
      if (digit !== null) continue
      givens[index] = 0
      // Undoing removals in reverse order gives a complete path of single candidates.
      if (reasoningCandidates(givens)[index].length === 1) {
        blanks += 1
        if (blanks === blankCount) break
      } else {
        givens[index] = answer[index]
      }
    }
    return { givens, answer }
  })
}
