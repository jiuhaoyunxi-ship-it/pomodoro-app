import styles from './WeeklyChart.module.css'

interface DayStat {
  date: string
  count: number
  totalMinutes: number
}

interface WeeklyChartProps {
  data: DayStat[]
}

const DAY_LABELS = ['一', '二', '三', '四', '五', '六', '日']

export default function WeeklyChart({ data }: WeeklyChartProps) {
  const maxCount = Math.max(...data.map((d) => d.count), 1)

  const today = new Date()
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>本周番茄</h3>
      <div className={styles.chart}>
        {data.map((day, i) => {
          const height = day.count > 0 ? (day.count / maxCount) * 120 : 4
          const isToday = day.date === todayStr
          return (
            <div key={day.date} className={styles.barGroup}>
              <div className={styles.barValue}>{day.count}</div>
              <div className={styles.barContainer}>
                <div
                  className={`${styles.bar} ${isToday ? styles.barToday : ''}`}
                  style={{ height: `${Math.max(height, 4)}px` }}
                />
              </div>
              <span className={`${styles.label} ${isToday ? styles.labelToday : ''}`}>
                {DAY_LABELS[i]}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
