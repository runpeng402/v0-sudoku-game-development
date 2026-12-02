import { generateSudokuRulesPdf } from "@/lib/printable-sudoku-pdf"

export async function GET() {
  return new Response(new Uint8Array(generateSudokuRulesPdf()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="sudoku-rules.pdf"',
      Link: '<https://www.sudokustudio.app/sudoku-rules-pdf>; rel="canonical"',
    },
  })
}
