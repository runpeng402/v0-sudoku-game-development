import type { Metadata } from "next"
import { SeoStrategiesPage } from "@/components/seo-strategies-page"
import { localizedAlternates } from "@/lib/seo-locales"

export const metadata: Metadata = {
  title: "数独策略：候选数、唯一数、数对和排除法 | SudokuStudio",
  description:
    "学习常用数独解题策略：从扫描和候选数开始，逐步掌握显性唯一数、隐性唯一数、数对和宫线排除等方法。每种技巧都配有说明和操作步骤，帮助你从入门水平稳步提升到能解中等和困难数独。",
  alternates: localizedAlternates("zh", "/strategies"),
}

export default function ZhStrategiesPage() {
  return <SeoStrategiesPage locale="zh" />
}
