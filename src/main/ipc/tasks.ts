import { randomUUID } from 'crypto'
import { ipcMain } from 'electron'
import { getTasks, setTasks } from '../store'
import type { Task } from '../../../renderer/types'

export function registerTaskHandlers(): void {
  ipcMain.handle('get-tasks', (): Task[] => {
    return getTasks()
  })

  ipcMain.handle('add-task', (_event, title: string): Task => {
    const tasks = getTasks()
    const newTask: Task = {
      id: randomUUID(),
      title,
      completed: false,
      estimatedPomodoros: 1,
      completedPomodoros: 0,
      createdAt: Date.now(),
      completedAt: null
    }
    tasks.push(newTask)
    setTasks(tasks)
    return newTask
  })

  ipcMain.handle('update-task', (_event, id: string, updates: Partial<Task>): Task | null => {
    const tasks = getTasks()
    const index = tasks.findIndex(t => t.id === id)
    if (index === -1) return null

    const updated = { ...tasks[index], ...updates }
    if (updates.completed && !tasks[index].completed) {
      updated.completedAt = Date.now()
    }
    tasks[index] = updated
    setTasks(tasks)
    return updated
  })

  ipcMain.handle('delete-task', (_event, id: string): void => {
    const tasks = getTasks().filter(t => t.id !== id)
    setTasks(tasks)
  })
}
