import { generateSudokuPuzzle, type SudokuDifficulty } from "@/lib/sudoku-generator"

export type PrintableLevel =
  | "easy"
  | "medium"
  | "hard"
  | "large-print"
  | "4-per-page"
  | "4x4-kids"
  | "6x6-kids"

type SudokuPuzzle = {
  title: string
  difficulty: string
  grid: number[][]
  solution: number[][]
  boxRows?: number
  boxCols?: number
}

export const printableLevels: Record<
  PrintableLevel,
  { label: string; filename: string; puzzleCount: number; difficulty: SudokuDifficulty }
> = {
  easy: {
    label: "Easy Sudoku",
    filename: "easy-sudoku-printable.pdf",
    puzzleCount: 4,
    difficulty: "easy",
  },
  medium: {
    label: "Medium Sudoku",
    filename: "medium-sudoku-printable.pdf",
    puzzleCount: 4,
    difficulty: "medium",
  },
  hard: {
    label: "Hard Sudoku",
    filename: "hard-sudoku-with-answers.pdf",
    puzzleCount: 4,
    difficulty: "hard",
  },
  "large-print": {
    label: "Large Print Sudoku",
    filename: "large-print-sudoku.pdf",
    puzzleCount: 2,
    difficulty: "easy",
  },
  "4-per-page": {
    label: "4 Per Page Sudoku",
    filename: "printable-sudoku-4-per-page.pdf",
    puzzleCount: 4,
    difficulty: "easy",
  },
  "4x4-kids": {
    label: "4x4 Kids Sudoku",
    filename: "4x4-sudoku-for-kids-printable.pdf",
    puzzleCount: 4,
    difficulty: "easy",
  },
  "6x6-kids": {
    label: "6x6 Kids Sudoku",
    filename: "6x6-sudoku-for-kids-printable.pdf",
    puzzleCount: 4,
    difficulty: "easy",
  },
}

const KIDS_4X4_PACK: Array<{ grid: number[][]; solution: number[][] }> = [
  {
    grid: [
      [1, 0, 3, 0],
      [0, 4, 0, 2],
      [2, 0, 4, 0],
      [0, 3, 0, 1],
    ],
    solution: [
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 1, 4, 3],
      [4, 3, 2, 1],
    ],
  },
  {
    grid: [
      [0, 2, 0, 4],
      [4, 0, 2, 0],
      [0, 1, 0, 3],
      [3, 0, 4, 0],
    ],
    solution: [
      [1, 2, 3, 4],
      [4, 3, 2, 1],
      [2, 1, 4, 3],
      [3, 4, 1, 2],
    ],
  },
  {
    grid: [
      [0, 0, 3, 4],
      [3, 4, 0, 0],
      [0, 0, 4, 1],
      [4, 1, 0, 0],
    ],
    solution: [
      [1, 2, 3, 4],
      [3, 4, 1, 2],
      [2, 3, 4, 1],
      [4, 1, 2, 3],
    ],
  },
  {
    grid: [
      [2, 0, 0, 1],
      [0, 1, 3, 0],
      [0, 4, 2, 0],
      [3, 0, 0, 4],
    ],
    solution: [
      [2, 3, 4, 1],
      [4, 1, 3, 2],
      [1, 4, 2, 3],
      [3, 2, 1, 4],
    ],
  },
]

const KIDS_6X6_PACK: Array<{ grid: number[][]; solution: number[][] }> = [
  {
    grid: [
      [1, 0, 3, 0, 5, 6],
      [0, 5, 6, 1, 0, 3],
      [2, 3, 0, 5, 6, 0],
      [5, 0, 1, 0, 3, 4],
      [0, 1, 2, 3, 0, 5],
      [6, 4, 0, 2, 1, 0],
    ],
    solution: [
      [1, 2, 3, 4, 5, 6],
      [4, 5, 6, 1, 2, 3],
      [2, 3, 4, 5, 6, 1],
      [5, 6, 1, 2, 3, 4],
      [3, 1, 2, 6, 4, 5],
      [6, 4, 5, 3, 1, 2],
    ],
  },
  {
    grid: [
      [0, 4, 5, 6, 0, 2],
      [6, 0, 2, 3, 4, 0],
      [4, 5, 0, 1, 2, 0],
      [0, 2, 3, 0, 5, 6],
      [2, 0, 4, 5, 0, 1],
      [5, 6, 0, 2, 3, 0],
    ],
    solution: [
      [3, 4, 5, 6, 1, 2],
      [6, 1, 2, 3, 4, 5],
      [4, 5, 6, 1, 2, 3],
      [1, 2, 3, 4, 5, 6],
      [2, 3, 4, 5, 6, 1],
      [5, 6, 1, 2, 3, 4],
    ],
  },
  {
    grid: [
      [2, 0, 4, 0, 6, 1],
      [5, 6, 0, 2, 0, 4],
      [0, 1, 2, 0, 4, 5],
      [6, 0, 5, 1, 0, 3],
      [1, 2, 0, 4, 5, 0],
      [0, 5, 6, 0, 1, 2],
    ],
    solution: [
      [2, 3, 4, 5, 6, 1],
      [5, 6, 1, 2, 3, 4],
      [3, 1, 2, 6, 4, 5],
      [6, 4, 5, 1, 2, 3],
      [1, 2, 3, 4, 5, 6],
      [4, 5, 6, 3, 1, 2],
    ],
  },
  {
    grid: [
      [0, 3, 1, 2, 0, 5],
      [2, 0, 5, 6, 1, 0],
      [1, 2, 0, 5, 6, 0],
      [0, 6, 2, 0, 3, 1],
      [3, 0, 6, 1, 0, 4],
      [5, 1, 0, 3, 4, 0],
    ],
    solution: [
      [6, 3, 1, 2, 4, 5],
      [2, 4, 5, 6, 1, 3],
      [1, 2, 3, 5, 6, 4],
      [4, 6, 2, 5, 3, 1],
      [3, 5, 6, 1, 2, 4],
      [5, 1, 4, 3, 2, 6],
    ],
  },
]

export function normalizePrintableLevel(level: string | null): PrintableLevel {
  if (
    level === "medium" ||
    level === "hard" ||
    level === "large-print" ||
    level === "4-per-page" ||
    level === "4x4-kids" ||
    level === "6x6-kids"
  ) {
    return level
  }

  return "easy"
}

export function generatePrintableSudokuPdf(level: PrintableLevel): Buffer {
  const config = printableLevels[level]
  if (level === "4x4-kids") {
    const puzzles: SudokuPuzzle[] = KIDS_4X4_PACK.map((item, idx) => ({
      title: `4x4 Kids Sudoku ${idx + 1}`,
      difficulty: "Kids 4x4",
      grid: item.grid,
      solution: item.solution,
      boxRows: 2,
      boxCols: 2,
    }))
    return buildPdf([
      drawFourPerPage(puzzles, "4x4 Sudoku for Kids (Use numbers 1 to 4)", false),
      drawFourPerPage(puzzles, "4x4 Sudoku for Kids - Answer Key", true),
    ])
  }

  if (level === "6x6-kids") {
    const puzzles: SudokuPuzzle[] = KIDS_6X6_PACK.map((item, idx) => ({
      title: `6x6 Kids Sudoku ${idx + 1}`,
      difficulty: "Kids 6x6",
      grid: item.grid,
      solution: item.solution,
      boxRows: 2,
      boxCols: 3,
    }))
    return buildPdf([
      drawFourPerPage(puzzles, "6x6 Sudoku for Kids (Use numbers 1 to 6)", false),
      drawFourPerPage(puzzles, "6x6 Sudoku for Kids - Answer Key", true),
    ])
  }

  const puzzles = Array.from({ length: config.puzzleCount }, (_, index) =>
    createPuzzle(config.label, config.difficulty, index + 1),
  )

  if (level === "4-per-page") {
    return buildPdf([
      drawFourPerPage(puzzles, "Printable Sudoku - 4 Per Page (Easy/Medium)", false),
      drawFourPerPage(puzzles, "Printable Sudoku - 4 Per Page Answer Key", true),
    ])
  }

  const pageStreams = [
    ...puzzles.map((puzzle, index) => drawPuzzlePage(puzzle, index + 1, level === "large-print")),
    ...puzzles.map((puzzle, index) => drawSolutionPage(puzzle, index + 1, level === "large-print")),
  ]

  return buildPdf(pageStreams)
}

export function generateSudokuRulesPdf(): Buffer {
  const puzzle = createPuzzle("Practice puzzle", "easy", 1)
  return buildPdf([
    [
      text("Sudoku Rules and Practice", 72, 742, 22),
      text("Fill each empty square with a digit from 1 to 9. Keep all given digits.", 72, 710, 11),
      text("1. Each row must contain each digit exactly once.", 72, 686, 11),
      text("2. Each column must contain each digit exactly once.", 72, 667, 11),
      text("3. Each bold 3x3 box must contain each digit exactly once.", 72, 648, 11),
      text("Pick a row that is nearly full. List its missing digits. For each empty", 72, 619, 11),
      text("square, cross off any digit already in its column or box.", 72, 602, 11),
      text("Try the puzzle below. The answer is on the second page.", 72, 569, 11),
      drawGrid(108, 146, 44, puzzle.grid, 17),
      text("SudokuStudio  |  sudokustudio.app", 72, 56, 10),
    ].join("\n"),
    drawSolutionPage(puzzle, 1, false),
  ])
}

function createPuzzle(difficulty: string, level: SudokuDifficulty, seed: number): SudokuPuzzle {
  const { puzzle, solution } = generateSudokuPuzzle(level)
  const grid = puzzle.map((row) => row.map((value) => value ?? 0))

  return {
    title: `${difficulty} Puzzle ${seed}`,
    difficulty,
    grid,
    solution,
  }
}

function drawPuzzlePage(puzzle: SudokuPuzzle, number: number, largePrint: boolean): string {
  const gridSize = largePrint ? 432 : 396
  const x = (612 - gridSize) / 2
  const y = largePrint ? 210 : 235
  const cellSize = gridSize / 9

  return [
    text("SudokuStudio Printable Sudoku", 72, 742, 18),
    text(`${puzzle.title} ${number}`, 72, 712, 15),
    text("Fill every row, column, and 3x3 box with the numbers 1-9.", 72, 690, 10),
    text("Solutions are included after the puzzle pages.", 72, 674, 10),
    drawGrid(x, y, cellSize, puzzle.grid, largePrint ? 20 : 17),
    text("sudokustudio.app", 72, 56, 9),
  ].join("\n")
}

function drawSolutionPage(puzzle: SudokuPuzzle, number: number, largePrint: boolean): string {
  const gridSize = largePrint ? 396 : 324
  const x = (612 - gridSize) / 2
  const y = largePrint ? 230 : 270
  const cellSize = gridSize / 9

  return [
    text("SudokuStudio Printable Sudoku", 72, 742, 18),
    text(`Solution ${number}`, 72, 712, 15),
    drawGrid(x, y, cellSize, puzzle.solution, largePrint ? 18 : 14),
    text("Check your answer, then try another puzzle at sudokustudio.app.", 72, 80, 10),
  ].join("\n")
}

function drawFourPerPage(puzzles: SudokuPuzzle[], heading: string, useSolution: boolean): string {
  const positions = [
    [54, 410],
    [324, 410],
    [54, 100],
    [324, 100],
  ] as const
  const gridSize = 234
  const commands = [
    text("SudokuStudio Printable Pack", 54, 748, 17),
    text(heading, 54, 724, 12),
  ]

  puzzles.slice(0, 4).forEach((puzzle, idx) => {
    const [x, y] = positions[idx]
    const matrix = useSolution ? puzzle.solution : puzzle.grid
    const n = matrix.length
    const cellSize = gridSize / n
    const fontSize = n === 4 ? 20 : n === 6 ? 16 : 12
    commands.push(text(`${puzzle.title}`, x, y + gridSize + 10, 11))
    commands.push(
      drawGrid(x, y, cellSize, matrix, fontSize, puzzle.boxRows ?? 3, puzzle.boxCols ?? 3),
    )
  })

  commands.push(text("sudokustudio.app - Free printable Sudoku with answer keys", 54, 48, 9))
  return commands.join("\n")
}

function drawGrid(
  x: number,
  y: number,
  cellSize: number,
  grid: number[][],
  fontSize: number,
  boxRows = 3,
  boxCols = 3,
): string {
  const n = grid.length
  const size = cellSize * n
  const commands: string[] = ["q"]

  for (let i = 0; i <= n; i++) {
    const weight = i % boxCols === 0 ? 2 : 0.5
    const pos = round(x + i * cellSize)
    commands.push(`${weight} w ${pos} ${round(y)} m ${pos} ${round(y + size)} l S`)
  }

  for (let i = 0; i <= n; i++) {
    const weight = i % boxRows === 0 ? 2 : 0.5
    const pos = round(y + i * cellSize)
    commands.push(`${weight} w ${round(x)} ${pos} m ${round(x + size)} ${pos} l S`)
  }

  grid.forEach((row, rowIndex) => {
    row.forEach((value, columnIndex) => {
      if (!value) return
      const textX = x + columnIndex * cellSize + cellSize / 2 - fontSize / 4
      const textY = y + (n - 1 - rowIndex) * cellSize + cellSize / 2 - fontSize / 3
      commands.push(text(String(value), textX, textY, fontSize))
    })
  })

  commands.push("Q")
  return commands.join("\n")
}

function buildPdf(pageStreams: string[]): Buffer {
  const objects: string[] = []
  const addObject = (content: string) => {
    objects.push(content)
    return objects.length
  }

  addObject("<< /Type /Catalog /Pages 2 0 R >>")
  addObject("")
  addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")

  const pageIds: number[] = []
  for (const stream of pageStreams) {
    const contentId = addObject(`<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`)
    const pageId = addObject(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`,
    )
    pageIds.push(pageId)
  }

  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`

  let pdf = "%PDF-1.4\n"
  const offsets = [0]
  objects.forEach((content, index) => {
    offsets.push(Buffer.byteLength(pdf, "utf8"))
    pdf += `${index + 1} 0 obj\n${content}\nendobj\n`
  })

  const xrefOffset = Buffer.byteLength(pdf, "utf8")
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return Buffer.from(pdf, "utf8")
}

function text(value: string, x: number, y: number, size: number): string {
  return `BT /F1 ${size} Tf ${round(x)} ${round(y)} Td (${escapePdfText(value)}) Tj ET`
}

function escapePdfText(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")
}

function round(value: number): string {
  return Number(value.toFixed(2)).toString()
}
