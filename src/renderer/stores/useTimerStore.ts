import { create } from 'zustand'
import type { TimerStatus, SessionType } from '../types'

interface TimerState {
  status: TimerStatus
  timeLeft: number
  totalDuration: number
  sessionType: SessionType
  sessionCount: number
  activeTaskId: string | null
  startTime: number | null

  setStatus: (status: TimerStatus) => void
  tick: () => void
  start: (duration: number, sessionType: SessionType) => void
  pause: () => void
  resume: () => void
  reset: () => void
  markCompleted: () => void
  setActiveTaskId: (id: string | null) => void
  incrementSessionCount: () => void
  skipToBreak: (breakDuration: number) => void
}

export const useTimerStore = create<TimerState>((set, get) => ({
  status: 'idle',
  timeLeft: 0,
  totalDuration: 0,
  sessionType: 'pomodoro',
  sessionCount: 0,
  activeTaskId: null,
  startTime: null,

  setStatus: (status) => set({ status }),

  tick: () => {
    const { timeLeft } = get()
    if (timeLeft <= 1) {
      set({ timeLeft: 0, status: 'completed' })
    } else {
      set({ timeLeft: timeLeft - 1 })
    }
  },

  start: (duration, sessionType) =>
    set({
      status: 'running',
      timeLeft: duration,
      totalDuration: duration,
      sessionType,
      startTime: Date.now()
    }),

  pause: () => set({ status: 'paused' }),

  resume: () => set({ status: 'running' }),

  reset: () =>
    set({
      status: 'idle',
      timeLeft: 0,
      totalDuration: 0,
      sessionType: 'pomodoro',
      startTime: null
    }),

  markCompleted: () => set({ status: 'completed' }),

  setActiveTaskId: (id) => set({ activeTaskId: id }),

  incrementSessionCount: () =>
    set((state) => ({ sessionCount: state.sessionCount + 1 })),

  skipToBreak: (breakDuration) =>
    set((state) => ({
      sessionType: state.sessionType === 'pomodoro' ? 'shortBreak' : 'pomodoro',
      timeLeft: breakDuration,
      totalDuration: breakDuration,
      status: 'running',
      startTime: Date.now()
    }))
}))
