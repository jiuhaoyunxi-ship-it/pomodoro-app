import { useEffect, useRef, useCallback } from 'react'
import { useTimerStore } from '../stores/useTimerStore'
import { useSettingsStore } from '../stores/useSettingsStore'
import { useTaskStore } from '../stores/useTaskStore'
import type { PomodoroRecord } from '../types'

export function useTimer() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const completedRef = useRef(false)

  const status = useTimerStore((s) => s.status)
  const timeLeft = useTimerStore((s) => s.timeLeft)
  const totalDuration = useTimerStore((s) => s.totalDuration)
  const sessionType = useTimerStore((s) => s.sessionType)
  const sessionCount = useTimerStore((s) => s.sessionCount)
  const activeTaskId = useTimerStore((s) => s.activeTaskId)
  const startTime = useTimerStore((s) => s.startTime)

  const tick = useTimerStore((s) => s.tick)
  const start = useTimerStore((s) => s.start)
  const pause = useTimerStore((s) => s.pause)
  const resume = useTimerStore((s) => s.resume)
  const reset = useTimerStore((s) => s.reset)
  const incrementSessionCount = useTimerStore((s) => s.incrementSessionCount)
  const skipToBreak = useTimerStore((s) => s.skipToBreak)

  const settings = useSettingsStore((s) => s.settings)
  const incrementPomodoro = useTaskStore((s) => s.incrementPomodoro)

  // Timer tick interval
  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(() => {
        tick()
      }, 1000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [status, tick])

  // Handle completion — fire once per completion
  useEffect(() => {
    if (status !== 'completed' || completedRef.current) return
    completedRef.current = true

    const actualDuration =
      startTime != null
        ? Math.round((Date.now() - startTime) / 1000)
        : totalDuration

    const record: PomodoroRecord = {
      id: crypto.randomUUID(),
      taskId: activeTaskId,
      type: sessionType,
      startTime: startTime ?? Date.now() - totalDuration * 1000,
      endTime: Date.now(),
      duration: actualDuration,
      completed: true
    }

    // Save record
    window.api.saveRecord(record).catch(() => {})

    // Notification
    if (settings.notificationsEnabled) {
      const labels = {
        pomodoro: '🍅 番茄钟完成！',
        shortBreak: '☕ 短休结束',
        longBreak: '🌴 长休结束，准备开始工作！'
      }
      const bodies = {
        pomodoro: '太棒了！休息一下吧~',
        shortBreak: '休息结束，继续加油！',
        longBreak: '精力恢复了吗？开始新的番茄吧！'
      }
      window.api
        .sendNotification(labels[sessionType], bodies[sessionType])
        .catch(() => {})
    }

    // Update task pomodoro count
    if (sessionType === 'pomodoro' && activeTaskId) {
      incrementPomodoro(activeTaskId)
    }

    // Auto transition
    const newCount =
      sessionType === 'pomodoro' ? sessionCount + 1 : sessionCount
    if (sessionType === 'pomodoro') {
      incrementSessionCount()
    }

    const isLongBreakDue =
      newCount % settings.longBreakInterval === 0 && newCount > 0

    if (sessionType === 'pomodoro') {
      if (settings.autoStartBreaks) {
        const breakDuration = isLongBreakDue
          ? settings.longBreakDuration
          : settings.shortBreakDuration
        const breakType = isLongBreakDue ? 'longBreak' : 'shortBreak'
        setTimeout(() => {
          completedRef.current = false
          start(breakDuration, breakType)
        }, 800)
      }
    } else {
      // Break ended
      if (settings.autoStartPomodoros) {
        setTimeout(() => {
          completedRef.current = false
          start(settings.pomodoroDuration, 'pomodoro')
        }, 800)
      }
    }
  }, [status])

  const handleStart = useCallback(() => {
    completedRef.current = false
    if (status === 'idle') {
      start(settings.pomodoroDuration, 'pomodoro')
    } else if (status === 'completed') {
      if (sessionType === 'pomodoro') {
        const newCount = sessionCount + 1
        const isLongBreakDue =
          newCount % settings.longBreakInterval === 0 && newCount > 0
        const breakDuration = isLongBreakDue
          ? settings.longBreakDuration
          : settings.shortBreakDuration
        const breakType = isLongBreakDue ? 'longBreak' : 'shortBreak'
        start(breakDuration, breakType)
      } else {
        start(settings.pomodoroDuration, 'pomodoro')
      }
    }
  }, [status, sessionType, sessionCount, settings, start])

  const handlePause = useCallback(() => {
    if (status === 'running') pause()
  }, [status, pause])

  const handleResume = useCallback(() => {
    if (status === 'paused') resume()
  }, [status, resume])

  const handleReset = useCallback(() => {
    completedRef.current = false
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    reset()
  }, [reset])

  const handleSkip = useCallback(() => {
    completedRef.current = false
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    const breakDuration =
      sessionType === 'pomodoro'
        ? settings.shortBreakDuration
        : settings.pomodoroDuration
    skipToBreak(breakDuration)
  }, [sessionType, settings, skipToBreak])

  return {
    status,
    timeLeft,
    sessionType,
    sessionCount,
    totalDuration,
    handleStart,
    handlePause,
    handleResume,
    handleReset,
    handleSkip
  }
}
