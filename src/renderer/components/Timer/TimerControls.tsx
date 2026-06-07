import type { TimerStatus, SessionType } from '../../types'
import styles from './TimerControls.module.css'

interface TimerControlsProps {
  status: TimerStatus
  sessionType: SessionType
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
  onSkip: () => void
}

export default function TimerControls({
  status,
  sessionType,
  onStart,
  onPause,
  onResume,
  onReset,
  onSkip
}: TimerControlsProps) {
  const isRunning = status === 'running'
  const isPaused = status === 'paused'
  const isIdle = status === 'idle'
  const isCompleted = status === 'completed'

  return (
    <div className={styles.controls}>
      {(isIdle || isCompleted) && (
        <button className={styles.btnStart} onClick={onStart}>
          {isCompleted ? '继续' : '开始专注'}
        </button>
      )}
      {isRunning && (
        <button className={styles.btnPause} onClick={onPause}>
          暂停
        </button>
      )}
      {isPaused && (
        <button className={styles.btnStart} onClick={onResume}>
          继续
        </button>
      )}
      {(isRunning || isPaused) && (
        <>
          <button className={styles.btnReset} onClick={onReset}>
            重置
          </button>
          <button className={styles.btnSkip} onClick={onSkip}>
            跳过
          </button>
        </>
      )}
    </div>
  )
}
