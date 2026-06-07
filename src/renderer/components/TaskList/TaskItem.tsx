import type { Task } from '../../types'
import styles from './TaskItem.module.css'

interface TaskItemProps {
  task: Task
  onToggle: () => void
  onDelete: () => void
}

export default function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <div className={`${styles.item} ${task.completed ? styles.completed : ''}`}>
      <button
        className={`${styles.checkbox} ${task.completed ? styles.checkboxChecked : ''}`}
        onClick={onToggle}
      >
        {task.completed ? '✓' : ''}
      </button>
      <div className={styles.body}>
        <span className={styles.title}>{task.title}</span>
        <span className={styles.meta}>
          🍅 {task.completedPomodoros}/{task.estimatedPomodoros}
        </span>
      </div>
      <button className={styles.delete} onClick={onDelete} title="删除">
        ×
      </button>
    </div>
  )
}
