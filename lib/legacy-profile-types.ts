export interface User {
  id: string
  username: string
  email: string
  createdAt: string
  lastLoginAt: string
  isGuest?: boolean
  preferences: {
    theme: string
    language: string
    difficulty: string
  }
}

export interface GameSession {
  id: string
  userId: string
  puzzleId: string
  difficulty: "easy" | "medium" | "hard"
  startTime: string
  endTime?: string
  completionTime?: number
  completed: boolean
  abandoned: boolean
  moves: GameMove[]
  hintsUsed: number
  errorsCount: number
  score?: number
}

export interface GameMove {
  timestamp: string
  row: number
  col: number
  value: number
  isCorrect: boolean
  wasHint: boolean
  undone?: boolean
}

export interface UserStats {
  userId: string
  totalGames: number
  completedGames: number
  abandonedGames: number
  bestTimes: {
    easy?: number
    medium?: number
    hard?: number
  }
  averageTimes: {
    easy?: number
    medium?: number
    hard?: number
  }
  totalPlayTime: number
  currentStreak: number
  longestStreak: number
  totalHintsUsed: number
  totalErrors: number
  achievements: string[]
  dailyActivity: Record<string, number>
  weeklyActivity: Record<string, number>
  deviceInfo: {
    browser: string
    platform: string
    language: string
  }
}
