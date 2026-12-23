import fixtures from "./sudoku-training-course.json"
import { trainingModules } from "./sudoku-training-catalog"
import type { TrainingExercise } from "./sudoku-training-types"

export const practiceLessons: TrainingExercise[] = trainingModules.flatMap(({ id, name, level }) =>
  fixtures.filter((exercise) => exercise.module === id && exercise.kind === "preview").map((exercise) => {
    const action = exercise.technique === "single" || exercise.technique === "hidden" ? "place" : "eliminate"
    const position = `row ${Math.floor(exercise.target / 9) + 1}, column ${exercise.target % 9 + 1}`
    return {
      topic: { id, name, level },
      kind: exercise.kind as TrainingExercise["kind"],
      board: exercise.board,
      target: exercise.target,
      answer: exercise.digit,
      action,
      prompt: action === "place" ? `Which digit belongs at ${position}?` : `Which candidate can you eliminate at ${position}?`,
      hint: exercise.hint,
      explanation: exercise.explanation,
      highlight: exercise.evidence.filter((cell) => cell !== exercise.target),
      followUp: exercise.followUp,
      choices: exercise.choices,
    }
  }),
)
