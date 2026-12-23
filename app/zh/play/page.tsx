import type { Metadata } from "next"
import { SudokuGamePage } from "@/components/sudoku-game-page"

const title = "在线玩数独 - 免费数独游戏 | SudokuStudio"
const description = "在线玩免费数独游戏，支持简单、中等、困难难度，并提供提示、计时和练习功能。"

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.sudokustudio.app/zh/play",
    languages: {
      en: "https://www.sudokustudio.app/play",
      zh: "https://www.sudokustudio.app/zh/play",
      es: "https://www.sudokustudio.app/es/play",
      "x-default": "https://www.sudokustudio.app/play",
    },
  },
  openGraph: {
    title,
    description,
    url: "https://www.sudokustudio.app/zh/play",
    siteName: "SudokuStudio",
    locale: "zh_CN",
    type: "website",
  },
}

export default function ZhPlayPage() {
  return <SudokuGamePage locale="zh" />
}
