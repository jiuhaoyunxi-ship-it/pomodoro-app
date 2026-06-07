import styles from './DailyStats.module.css'

interface StatsData {
  completedPomodoros: number
  totalFocusTime: number
  dailyGoal: number
}

interface DailyStatsProps {
  stats: StatsData
}

export default function DailyStats({ stats }: DailyStatsProps) {
  const progress = Math.min(stats.completedPomodoros / stats.dailyGoal, 1)
  const progressPercent = Math.round(progress * 100)

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>今日统计</h3>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.statValue}>{stats.completedPomodoros}</span>
          <span className={styles.statLabel}>完成番茄</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.statItem}>
          <span className={styles.statValue}>{stats.totalFocusTime}</span>
          <span className={styles.statLabel}>专注分钟</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.statItem}>
          <span className={styles.statValue}>
            {stats.completedPomodoros}/{stats.dailyGoal}
          </span>
          <span className={styles.statLabel}>目标进度</span>
        </div>
      </div>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <span className={styles.goalText}>
        每日目标：{stats.dailyGoal} 个番茄 · 已完成 {progressPercent}%
      </span>
    </div>
  )
}
