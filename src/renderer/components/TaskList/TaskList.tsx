import { useEffect } from 'react'
import { useTaskStore } from '../../stores/useTaskStore'
import TaskInput from './TaskInput'
import TaskItem from './TaskItem'
import styles from './TaskList.module.css'

export default function TaskList() {
  const { tasks, loading, loadTasks, addTask, updateTask, deleteTask, toggleTask } =
    useTaskStore()

  useEffect(() => {
    loadTasks()
  }, [])

  const activeTasks = tasks.filter((t) => !t.completed)
  const completedTasks = tasks.filter((t) => t.completed)

  return (
    <div className={styles.container}>
      <TaskInput onAdd={addTask} />
      {loading ? (
        <p className={styles.empty}>加载中...</p>
      ) : tasks.length === 0 ? (
        <p className={styles.empty}>暂无任务，添加一个吧 ✨</p>
      ) : (
        <div className={styles.lists}>
          {activeTasks.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                进行中 ({activeTasks.length})
              </h3>
              {activeTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={() => toggleTask(task.id)}
                  onDelete={() => deleteTask(task.id)}
                />
              ))}
            </div>
          )}
          {completedTasks.length > 0 && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                已完成 ({completedTasks.length})
              </h3>
              {completedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={() => toggleTask(task.id)}
                  onDelete={() => deleteTask(task.id)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
