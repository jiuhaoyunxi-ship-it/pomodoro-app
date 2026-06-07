import type { TimerStatus, SessionType } from '../../types'
import styles from './Timer.module.css'

interface TimerProps {
  timeLeft: number
  sessionType: SessionType
  status: TimerStatus
}

export default function Timer({ timeLeft, sessionType, status }: TimerProps) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const displayMinutes = String(minutes).padStart(2, '0')
  const displaySeconds = String(seconds).padStart(2, '0')

  const isBreak = sessionType !== 'pomodoro'
  const isCompleted = status === 'completed'

  return (
    <div className={styles.timer}>
      <span className={`${styles.time} ${isBreak ? styles.timeBreak : ''} ${isCompleted ? styles.timeCompleted : ''}`}>
        {displayMinutes}
        <span className={styles.separator}>:</span>
        {displaySeconds}
      </span>
    </div>
  )
}
