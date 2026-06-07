import { create } from 'zustand'
import type { PomodoroRecord } from '../types'

interface StatsData {
  completedPomodoros: number
  totalFocusTime: number
  dailyGoal: number
}

interface DayStat {
  date: string
  count: number
  totalMinutes: number
}

interface StatsState {
  today: StatsData
  weekStats: DayStat[]
  todayRecords: PomodoroRecord[]
  weekRecords: PomodoroRecord[]
  loading: boolean

  loadStats: () => Promise<void>
}

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getWeekDates(): string[] {
  const dates: string[] = []
  const now = new Date()
  const dayOfWeek = now.getDay()
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek

  for (let i = 0; i < 7; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() + mondayOffset + i)
    dates.push(formatDate(d))
  }
  return dates
}

export const useStatsStore = create<StatsState>((set) => ({
  today: { completedPomodoros: 0, totalFocusTime: 0, dailyGoal: 8 },
  weekStats: [],
  todayRecords: [],
  weekRecords: [],
  loading: false,

  loadStats: async () => {
    set({ loading: true })
    try {
      const [todayRecords, weekRecords] = await Promise.all([
        window.api.getTodayRecords(),
        window.api.getWeekRecords()
      ])

      const todayDate = formatDate(new Date())
      const todayPomodoros = todayRecords.filter(
        (r) => r.type === 'pomodoro' && r.completed
      )
      const todayFocusTime = todayPomodoros.reduce(
        (sum, r) => sum + r.duration,
        0
      )

      const weekDates = getWeekDates()
      const weekStats: DayStat[] = weekDates.map((date) => {
        const dayRecords = weekRecords.filter((r) => {
          const d = new Date(r.startTime)
          return formatDate(d) === date
        })
        const dayPomodoros = dayRecords.filter(
          (r) => r.type === 'pomodoro' && r.completed
        )
        return {
          date,
          count: dayPomodoros.length,
          totalMinutes: Math.round(
            dayPomodoros.reduce((sum, r) => sum + r.duration, 0) / 60
          )
        }
      })

      set({
        today: {
          completedPomodoros: todayPomodoros.length,
          totalFocusTime: Math.round(todayFocusTime / 60),
          dailyGoal: 8
        },
        weekStats,
        todayRecords,
        weekRecords,
        loading: false
      })
    } catch {
      set({ loading: false })
    }
  }
}))
