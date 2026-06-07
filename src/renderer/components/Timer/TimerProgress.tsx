import { type ReactNode } from 'react'
import type { TimerStatus, SessionType } from '../../types'
import styles from './TimerProgress.module.css'

interface TimerProgressProps {
  progress: number // 0 to 1
  sessionType: SessionType
  status: TimerStatus
  children: ReactNode
}

const SIZE = 260
const STROKE_WIDTH = 8
const RADIUS = (SIZE - STROKE_WIDTH) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function TimerProgress({
  progress,
  sessionType,
  status,
  children
}: TimerProgressProps) {
  const isBreak = sessionType !== 'pomodoro'
  const isRunning = status === 'running'

  const strokeColor = isBreak ? 'var(--color-break)' : 'var(--color-primary)'
  const trackColor = 'var(--color-border)'

  const dashOffset = CIRCUMFERENCE * (1 - progress)

  return (
    <div className={styles.container}>
      <svg
        className={styles.svg}
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
      >
        {/* Track circle */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={trackColor}
          strokeWidth={STROKE_WIDTH}
        />
        {/* Progress circle */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={strokeColor}
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          className={isRunning ? styles.progressAnimated : ''}
          style={{
            transition: 'stroke-dashoffset 0.5s ease, stroke 0.3s ease'
          }}
        />
      </svg>
      <div className={styles.content}>{children}</div>
    </div>
  )
}
