import { useState, useEffect } from 'react'
import { useTimer } from './hooks/useTimer'
import { useSettingsStore } from './stores/useSettingsStore'
import { useTaskStore } from './stores/useTaskStore'
import { useStatsStore } from './stores/useStatsStore'
import Timer from './components/Timer/Timer'
import TimerControls from './components/Timer/TimerControls'
import TimerProgress from './components/Timer/TimerProgress'
import TaskList from './components/TaskList/TaskList'
import Statistics from './components/Statistics/Statistics'
import Settings from './components/Settings/Settings'
import styles from './App.module.css'

type View = 'timer' | 'tasks' | 'stats' | 'settings'

const navItems: { key: View; label: string; icon: string }[] = [
  { key: 'timer', label: '计时', icon: '⏱' },
  { key: 'tasks', label: '任务', icon: '📋' },
  { key: 'stats', label: '统计', icon: '📊' },
  { key: 'settings', label: '设置', icon: '⚙' }
]

export default function App() {
  const [view, setView] = useState<View>('timer')
  const timer = useTimer()
  const { settings, loaded, loadSettings } = useSettingsStore()
  const loadTasks = useTaskStore((s) => s.loadTasks)
  const loadStats = useStatsStore((s) => s.loadStats)

  useEffect(() => {
    loadSettings()
    loadTasks()
  }, [])

  useEffect(() => {
    loadStats()
  }, [timer.status])

  const handleViewChange = (v: View) => {
    setView(v)
    // Refresh data when entering a view
    if (v === 'tasks') loadTasks()
    if (v === 'stats') loadStats()
  }

  const currentNavItem = navItems.find((n) => n.key === view)!

  return (
    <div className={styles.app}>
      <nav className={styles.sidebar}>
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`${styles.navItem} ${view === item.key ? styles.navItemActive : ''}`}
            onClick={() => handleViewChange(item.key)}
            title={item.label}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>{currentNavItem.label}</h1>
        </header>
        <div className={styles.content}>
          {view === 'timer' && (
            <div className={styles.timerContainer}>
              <TimerProgress
                progress={timer.totalDuration > 0 ? timer.timeLeft / timer.totalDuration : 1}
                sessionType={timer.sessionType}
                status={timer.status}
              >
                <Timer timeLeft={timer.timeLeft} sessionType={timer.sessionType} status={timer.status} />
              </TimerProgress>
              <TimerControls
                status={timer.status}
                sessionType={timer.sessionType}
                onStart={timer.handleStart}
                onPause={timer.handlePause}
                onResume={timer.handleResume}
                onReset={timer.handleReset}
                onSkip={timer.handleSkip}
              />
              <div className={styles.sessionInfo}>
                <span className={styles.sessionBadge}>
                  {timer.sessionType === 'pomodoro'
                    ? `🍅 专注 ${timer.sessionCount + 1}`
                    : timer.sessionType === 'shortBreak'
                      ? `☕ 短休`
                      : `🌴 长休`}
                </span>
              </div>
            </div>
          )}
          {view === 'tasks' && <TaskList />}
          {view === 'stats' && <Statistics />}
          {view === 'settings' && <Settings />}
        </div>
      </main>
    </div>
  )
}
