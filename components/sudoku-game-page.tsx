"use client"

import { useState, useEffect, useRef, type KeyboardEvent } from "react"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, RotateCcw, Shuffle, Clock, Lightbulb, Home, ArrowLeft, User } from "lucide-react"
import type { Theme } from "@/components/theme-selector"
import { getThemeStyles, getSeasonalTheme } from "@/lib/themes"
import { I18nProvider } from "@/components/i18n-provider"
import { HintSystem } from "@/components/hint-system"
import { ThemeSelector } from "@/components/theme-selector"
import { LanguageSelector } from "@/components/language-selector"
import { authService, type User as UserProfile } from "@/services/auth-service"
import { AuthModal } from "@/components/auth-modal"
import { UserProfile as UserProfileComponent } from "@/components/user-profile"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { CelebrationModal } from "@/components/celebration-modal"
import Link from "next/link"
import { localizedPath, type SeoLocale } from "@/lib/seo-locales"
import { generateSudokuPuzzle, type SudokuDifficulty, type SudokuGrid } from "@/lib/sudoku-generator"

type CellState = "correct" | "incorrect" | "empty" | "given"

interface SudokuGameState {
  puzzle: SudokuGrid
  solution: SudokuGrid
  userGrid: SudokuGrid
  selectedCell: [number, number] | null
  isComplete: boolean
  errors: boolean[][]
}

type HintType = "answer" | "possible" | "error" | "technique"

function SudokuGameContent() {
  const { t, i18n, ready } = useTranslation()
  const activeLocale: SeoLocale = ready && i18n.language?.startsWith("zh") ? "zh" : ready && i18n.language?.startsWith("es") ? "es" : "en"

  const [gameState, setGameState] = useState<SudokuGameState>({
    puzzle: Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)),
    solution: Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)),
    userGrid: Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)),
    selectedCell: null,
    isComplete: false,
    errors: Array(9)
      .fill(null)
      .map(() => Array(9).fill(false)),
  })

  const [timer, setTimer] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [difficulty, setDifficulty] = useState<SudokuDifficulty>("easy")
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => getSeasonalTheme())
  const [hintsUsed, setHintsUsed] = useState(0)
  const [teachingMode, setTeachingMode] = useState(false)
  const [hintHighlights, setHintHighlights] = useState<[number, number][]>([])
  const [possibleNumbers, setPossibleNumbers] = useState<{ [key: string]: number[] }>({})
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [authRequiredFor, setAuthRequiredFor] = useState<string>("")
  const [showUserProfile, setShowUserProfile] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const roundId = useRef("")
  const [hintRevision, setHintRevision] = useState(0)
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const candidateTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  function clearHintTimers() {
    clearTimeout(highlightTimer.current)
    candidateTimers.current.forEach((timer) => clearTimeout(timer))
    candidateTimers.current.clear()
  }

  useEffect(() => clearHintTimers, [])

  const isRTL = ready && i18n && ["ar", "he"].includes(i18n.language)
  const themeStyles = getThemeStyles(currentTheme)

  useEffect(() => {
    const user = authService.getCurrentUser()
    if (user) {
      setCurrentUser(user)
    }
  }, [])

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning && !gameState.isComplete) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning, gameState.isComplete])

  // Format timer display with localization
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    const timeString = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`

    // Use locale-specific number formatting
    if (ready && i18n && i18n.language === "ar") {
      return timeString.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number.parseInt(d)])
    }

    return timeString
  }

  // Handle hint usage
  const handleHintUsed = (type: HintType, data: any) => {
    setHintsUsed((prev) => prev + 1)

    switch (type) {
      case "answer":
        if (data.cell && data.answer) {
          const [row, col] = data.cell
          handleCellInput(row, col, data.answer)
          setHintHighlights([data.cell])
          clearTimeout(highlightTimer.current)
          highlightTimer.current = setTimeout(() => setHintHighlights([]), 3000)
        }
        break

      case "possible":
        if (data.cell && data.possible) {
          const key = `${data.cell[0]}-${data.cell[1]}`
          setPossibleNumbers((prev) => ({ ...prev, [key]: data.possible }))
          clearTimeout(candidateTimers.current.get(key))
          const timeout = setTimeout(() => {
            candidateTimers.current.delete(key)
            setPossibleNumbers((prev) => {
              const newState = { ...prev }
              delete newState[key]
              return newState
            })
          }, 10000)
          candidateTimers.current.set(key, timeout)
        }
        break

      case "technique":
        if (data.highlightCells) {
          setHintHighlights(data.highlightCells)
          clearTimeout(highlightTimer.current)
          highlightTimer.current = setTimeout(() => setHintHighlights([]), 5000)
        }
        if (data.autoFill && data.cell && data.value) {
          const [row, col] = data.cell
          if (data.value === gameState.solution[row][col]) handleCellInput(row, col, data.value)
        }
        break
    }
  }

  // Generate new puzzle
  function generateNewPuzzle(nextDifficulty = difficulty, player = currentUser) {
    const { puzzle, solution } = generateSudokuPuzzle(nextDifficulty)
    roundId.current = `puzzle_${Date.now()}_${Math.random().toString(36).slice(2)}`
    clearHintTimers()
    setShowCelebration(false)
    setDifficulty(nextDifficulty)

    let firstEmpty: [number, number] | null = null
    for (let r = 0; r < 9 && !firstEmpty; r++) {
      for (let c = 0; c < 9; c++) {
        if (puzzle[r][c] === null) {
          firstEmpty = [r, c]
          break
        }
      }
    }

    setGameState({
      puzzle,
      solution,
      userGrid: puzzle.map((row) => [...row]),
      selectedCell: firstEmpty,
      isComplete: false,
      errors: Array(9)
        .fill(null)
        .map(() => Array(9).fill(false)),
    })

    setTimer(0)
    setIsTimerRunning(true)
    setHintsUsed(0)
    setHintHighlights([])
    setPossibleNumbers({})

    // Start game session if user is authenticated
    if (player) {
      authService.startGameSession(roundId.current, nextDifficulty)
    }
  }

  // Validate user input
  const validateCell = (row: number, col: number, value: number | null): boolean => {
    if (value === null) return true
    return value === gameState.solution[row][col]
  }

  // Handle cell input
  const handleCellInput = (row: number, col: number, value: number | null) => {
    if (gameState.isComplete || gameState.puzzle[row][col] !== null) return

    const newUserGrid = gameState.userGrid.map((r) => [...r])
    const newErrors = gameState.errors.map((r) => [...r])

    newUserGrid[row][col] = value
    const isCorrect = value === null || validateCell(row, col, value)
    newErrors[row][col] = value !== null && !isCorrect

    // Record move if user is authenticated
    if (currentUser && value !== null) {
      authService.recordMove(row, col, value, isCorrect)
    }

    // Check if puzzle is complete
    const isComplete = newUserGrid.every((row, r) =>
      row.every((cell, c) => cell !== null && cell === gameState.solution[r][c]),
    )

    if (isComplete) {
      setIsTimerRunning(false)
      setShowCelebration(true)
      // End game session
      if (currentUser) {
        authService.completeGameSession(true)
      }
    }

    setGameState((prev) => ({
      ...prev,
      userGrid: newUserGrid,
      errors: newErrors,
      isComplete,
    }))
  }

  // Handle cell click
  const handleCellClick = (row: number, col: number) => {
    setGameState((prev) => ({
      ...prev,
      selectedCell: [row, col],
    }))
  }

  function handleBoardKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || gameState.isComplete) return
    const cell = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-cell]")
    const coords = cell?.dataset.cell ? cell.dataset.cell.split("-").map(Number) : gameState.selectedCell
    if (!coords) return
    const [row, col] = coords

    if (/^[1-9]$/.test(event.key)) {
      event.preventDefault()
      handleCellInput(row, col, Number(event.key))
      return
    }
    if (["Backspace", "Delete", "0"].includes(event.key)) {
      event.preventDefault()
      handleCellInput(row, col, null)
      return
    }

    const offsets: Record<string, [number, number]> = {
      ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1],
    }
    const offset = offsets[event.key]
    if (!offset) return
    event.preventDefault()
    const nextRow = row + offset[0]
    const nextCol = col + offset[1]
    if (nextRow >= 0 && nextRow < 9 && nextCol >= 0 && nextCol < 9) {
      handleCellClick(nextRow, nextCol)
      event.currentTarget.querySelector<HTMLButtonElement>(
        `[data-cell="${nextRow}-${nextCol}"]`,
      )?.focus()
    }
  }

  const docKeyHandler = useRef<(event: globalThis.KeyboardEvent) => void>(() => {})
  docKeyHandler.current = (event: globalThis.KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || gameState.isComplete) return
    const target = event.target as HTMLElement | null
    if (target?.closest("input, textarea, select, [contenteditable=true], button[data-cell]")) return
    if (!gameState.selectedCell) return
    const [row, col] = gameState.selectedCell
    if (/^[1-9]$/.test(event.key)) {
      event.preventDefault()
      handleCellInput(row, col, Number(event.key))
    } else if (["Backspace", "Delete", "0"].includes(event.key)) {
      event.preventDefault()
      handleCellInput(row, col, null)
    }
  }

  useEffect(() => {
    const listener = (event: globalThis.KeyboardEvent) => docKeyHandler.current(event)
    document.addEventListener("keydown", listener)
    return () => document.removeEventListener("keydown", listener)
  }, [])

  // Reset puzzle
  const resetPuzzle = () => {
    clearHintTimers()
    setShowCelebration(false)
    setHintRevision((revision) => revision + 1)
    if (currentUser && roundId.current) authService.startGameSession(roundId.current, difficulty)
    setGameState((prev) => {
      let firstEmpty: [number, number] | null = null
      for (let r = 0; r < 9 && !firstEmpty; r++) {
        for (let c = 0; c < 9; c++) {
          if (prev.puzzle[r][c] === null) {
            firstEmpty = [r, c]
            break
          }
        }
      }
      return {
        ...prev,
        userGrid: prev.puzzle.map((row) => [...row]),
        selectedCell: firstEmpty,
        isComplete: false,
        errors: Array(9)
          .fill(null)
          .map(() => Array(9).fill(false)),
      }
    })
    setTimer(0)
    setIsTimerRunning(true)
    setHintsUsed(0)
    setHintHighlights([])
    setPossibleNumbers({})
  }

  // Get cell state for styling
  const getCellState = (row: number, col: number): CellState => {
    if (gameState.errors[row][col]) return "incorrect"
    if (gameState.puzzle[row][col] !== null) return "given"
    if (gameState.userGrid[row][col] !== null) return "correct"
    return "empty"
  }

  const handleAuthSuccess = (user: UserProfile) => {
    setShowAuthModal(false)
    // Update user data
    setCurrentUser(user)

    // If authentication was required for a specific difficulty, set that difficulty
    if (authRequiredFor === "medium" || authRequiredFor === "hard") {
      generateNewPuzzle(authRequiredFor, user)
    }
  }

  // Generate initial puzzle on component mount
  useEffect(() => {
    generateNewPuzzle("easy", authService.getCurrentUser())
  }, [])

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen ${themeStyles.background} p-4 transition-all duration-300`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-2xl mx-auto">
        <Card className={`mb-6 ${themeStyles.card}`}>
          <CardHeader className="py-3 text-center">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <h1>{t("game.heading")}</h1>
                {"decoration" in themeStyles && themeStyles.decoration && (
                  <span className="text-lg">{Array.from(themeStyles.decoration).join(" ")}</span>
                )}
              </CardTitle>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {formatTime(timer)}
                </Badge>
                <Badge variant={gameState.isComplete ? "default" : "secondary"}>
                  {gameState.isComplete ? t("game.complete") : t(`game.difficulty.${difficulty}`)}
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap gap-1.5">
                <Button
                  variant={difficulty === "easy" ? "default" : "outline"}
                  size="sm"
                  onClick={() => { if (difficulty !== "easy") generateNewPuzzle("easy") }}
                  className={difficulty === "easy" ? themeStyles.primary : ""}
                >
                  {t("game.difficulty.easy")}
                </Button>
                <Button
                  variant={difficulty === "medium" ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    if (difficulty !== "medium") generateNewPuzzle("medium")
                  }}
                  className={difficulty === "medium" ? themeStyles.primary : ""}
                >
                  {t("game.difficulty.medium")}
                </Button>
                <Button
                  variant={difficulty === "hard" ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    if (difficulty !== "hard") generateNewPuzzle("hard")
                  }}
                  className={difficulty === "hard" ? themeStyles.primary : ""}
                >
                  {t("game.difficulty.hard")}
                </Button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <Button size="sm" onClick={() => generateNewPuzzle()} className={`flex items-center gap-1.5 ${themeStyles.primary}`}>
                  <Shuffle className="w-3.5 h-3.5" />
                  {t("game.newGame")}
                </Button>
                <Button size="sm" onClick={resetPuzzle} variant="outline" className="flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t("game.reset")}
                </Button>
                <Button
                  size="sm"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  variant="outline"
                  className="flex items-center gap-1.5"
                  disabled={gameState.isComplete}
                >
                  {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isTimerRunning ? t("game.pause") : t("game.resume")}
                </Button>
                <Button
                  size="sm"
                  onClick={() => setTeachingMode(!teachingMode)}
                  variant={teachingMode ? "default" : "outline"}
                  className="flex items-center gap-1.5"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {t("hints.teachingMode")}
                </Button>
                <ThemeSelector currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
              </div>
            </div>

            {/* Hint System */}
            {(teachingMode || hintsUsed > 0) && (
              <div className="mb-6">
                <HintSystem
                  key={`${roundId.current}-${hintRevision}`}
                  puzzle={gameState.puzzle}
                  solution={gameState.solution}
                  userGrid={gameState.userGrid}
                  selectedCell={gameState.selectedCell}
                  errors={gameState.errors}
                  onHintUsed={handleHintUsed}
                  hintsUsed={hintsUsed}
                  teachingMode={teachingMode}
                  onTeachingModeToggle={() => setTeachingMode(!teachingMode)}
                />
              </div>
            )}

            {/* Sudoku Grid */}
            <div onKeyDown={handleBoardKeyDown} className="grid grid-cols-9 gap-0 mx-auto w-fit border-4 border-gray-800 rounded-lg overflow-hidden">
              {gameState.userGrid.map((row, rowIndex) =>
                row.map((cell, colIndex) => {
                  const isSelected =
                    gameState.selectedCell?.[0] === rowIndex && gameState.selectedCell?.[1] === colIndex
                  const cellState = getCellState(rowIndex, colIndex)
                  const isInSameRow = gameState.selectedCell?.[0] === rowIndex
                  const isInSameCol = gameState.selectedCell?.[1] === colIndex
                  const isInSameBox =
                    gameState.selectedCell &&
                    Math.floor(gameState.selectedCell[0] / 3) === Math.floor(rowIndex / 3) &&
                    Math.floor(gameState.selectedCell[1] / 3) === Math.floor(colIndex / 3)

                  return (
                    <button
                      key={`${rowIndex}-${colIndex}`}
                      className={`
                        w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-sm sm:text-base md:text-lg font-semibold
                        border border-gray-300 transition-all duration-150 relative
                        ${rowIndex % 3 === 2 && rowIndex !== 8 ? "border-b-2 border-b-gray-800" : ""}
                        ${colIndex % 3 === 2 && colIndex !== 8 ? "border-r-2 border-r-gray-800" : ""}
                        ${isSelected ? `${themeStyles.accent} ring-2 ring-blue-500` : ""}
                        ${!isSelected && (isInSameRow || isInSameCol || isInSameBox) ? "bg-blue-50" : ""}
                        ${cellState === "given" ? "bg-gray-100 text-gray-800 font-bold" : ""}
                        ${cellState === "correct" ? "bg-white text-blue-600" : ""}
                        ${cellState === "incorrect" ? "bg-red-100 text-red-600" : ""}
                        ${cellState === "empty" ? "bg-white text-gray-400" : ""}
                        ${
                          hintHighlights.some(([r, c]) => r === rowIndex && c === colIndex)
                            ? "bg-yellow-200 ring-2 ring-yellow-400"
                            : ""
                        }
                        hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500
                        ${gameState.isComplete ? "bg-green-50" : ""}
                      `}
                      data-cell={`${rowIndex}-${colIndex}`}
                      aria-label={`${rowIndex + 1}, ${colIndex + 1}: ${cell ?? "–"}`}
                      onFocus={() => handleCellClick(rowIndex, colIndex)}
                      onClick={() => handleCellClick(rowIndex, colIndex)}
                      disabled={gameState.isComplete}
                    >
                      <div className="relative w-full h-full flex items-center justify-center">
                        {cell || ""}
                        {/* Show possible numbers */}
                        {!cell && possibleNumbers[`${rowIndex}-${colIndex}`] && (
                          <div className="absolute inset-0 grid grid-cols-3 gap-0 text-xs text-gray-400 p-0.5">
                            {Array.from({ length: 9 }, (_, i) => i + 1).map((num) => (
                              <div key={num} className="flex items-center justify-center text-[8px]">
                                {possibleNumbers[`${rowIndex}-${colIndex}`]?.includes(num) ? num : ""}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </button>
                  )
                }),
              )}
            </div>

            {/* Number input buttons for all devices */}
            <div className="mx-auto mt-3 grid max-w-[432px] grid-cols-10 gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <Button
                  key={num}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (gameState.selectedCell) {
                      const [row, col] = gameState.selectedCell
                      handleCellInput(row, col, num)
                    }
                  }}
                  disabled={!gameState.selectedCell || gameState.isComplete}
                  className="h-9 min-w-0 px-0 text-base font-semibold"
                >
                  {num}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (gameState.selectedCell) {
                    const [row, col] = gameState.selectedCell
                    handleCellInput(row, col, null)
                  }
                }}
                disabled={!gameState.selectedCell || gameState.isComplete}
                className="h-9 min-w-0 px-1 text-xs font-medium"
              >
                {t("game.clear")}
              </Button>
            </div>

            <div className="text-center mt-4 text-sm text-gray-600 space-y-1">
              <p className="hidden sm:block">{t("game.instructions.desktop")}</p>
              <p className="sm:hidden">{t("game.instructions.mobile")}</p>
              <p>{t("game.instructions.navigation")}</p>
            </div>

            {gameState.isComplete && (
              <div className="text-center mt-4 p-4 bg-green-100 rounded-lg">
                <p className="text-green-800 font-semibold text-lg">{t("game.congratulations")}</p>
                <p className="text-green-600">{t("celebration.time")}: {formatTime(timer)}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onClose={() => setShowCelebration(false)}
        onNewGame={() => {
          setShowCelebration(false)
          generateNewPuzzle()
        }}
        gameStats={{
          time: timer,
          difficulty: difficulty,
          hintsUsed: hintsUsed,
          mistakes: gameState.errors.flat().filter(Boolean).length,
          isPersonalBest: false,
        }}
        gameType="full"
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
        requiredFor={authRequiredFor}
      />

      {/* User Profile Modal */}
      {showUserProfile && currentUser && (
        <Dialog open={showUserProfile} onOpenChange={setShowUserProfile}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
            <UserProfileComponent user={currentUser} onClose={() => setShowUserProfile(false)} />
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

interface SudokuGamePageProps {
  locale?: SeoLocale
}

export function SudokuGamePage({ locale = "en" }: SudokuGamePageProps) {
  return (
    <I18nProvider initialLanguage={locale}>
      <SudokuGameContent />
    </I18nProvider>
  )
}
