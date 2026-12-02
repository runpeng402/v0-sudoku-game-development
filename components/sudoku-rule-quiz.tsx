"use client"

import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"

export function SudokuRuleQuiz({ question, choices, correct, explanation, retry, children }: {
  question: string
  choices: string[]
  correct: number
  explanation: string
  retry: string
  children?: ReactNode
}) {
  const [answer, setAnswer] = useState<number | null>(null)
  return (
    <fieldset className="min-w-0 rounded-xl border bg-slate-50 p-4 sm:p-5">
      <legend className="max-w-full px-2 font-semibold">{question}</legend>
      {children}
      <div className="flex flex-wrap gap-2">
        {choices.map((choice, index) => (
          <Button key={choice} type="button" variant={answer === index ? "default" : "outline"}
            aria-pressed={answer === index} className="min-h-11"
            onClick={() => setAnswer(index)}>
            {choice}
          </Button>
        ))}
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm text-slate-700">
        {answer === null ? "" : answer === correct ? explanation : retry}
      </p>
    </fieldset>
  )
}
