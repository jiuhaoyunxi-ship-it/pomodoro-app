import { useEffect } from 'react'
import { useStatsStore } from '../../stores/useStatsStore'
import DailyStats from './DailyStats'
import WeeklyChart from './WeeklyChart'
import styles from './Statistics.module.css'

export default function Statistics() {
  const { today, weekStats, loading, loadStats } = useStatsStore()

  useEffect(() => {
    loadStats()
  }, [])

  return (
    <div className={styles.container}>
      {loading ? (
        <p className={styles.loading}>加载中...</p>
      ) : (
        <>
          <DailyStats stats={today} />
          <WeeklyChart data={weekStats} />
        </>
      )}
    </div>
  )
}
