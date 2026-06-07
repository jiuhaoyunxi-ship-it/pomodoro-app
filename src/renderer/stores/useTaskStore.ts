import { create } from 'zustand'
import type { Task } from '../types'

interface TaskState {
  tasks: Task[]
  loading: boolean

  loadTasks: () => Promise<void>
  addTask: (title: string) => Promise<Task | null>
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  toggleTask: (id: string) => Promise<void>
  incrementPomodoro: (id: string) => Promise<void>
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  loading: false,

  loadTasks: async () => {
    set({ loading: true })
    try {
      const tasks = await window.api.getTasks()
      set({ tasks, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  addTask: async (title) => {
    try {
      const task = await window.api.addTask(title)
      set((state) => ({ tasks: [...state.tasks, task] }))
      return task
    } catch {
      return null
    }
  },

  updateTask: async (id, updates) => {
    try {
      const updated = await window.api.updateTask(id, updates)
      if (updated) {
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? updated : t))
        }))
      }
    } catch {
      // ignore
    }
  },

  deleteTask: async (id) => {
    try {
      await window.api.deleteTask(id)
      set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }))
    } catch {
      // ignore
    }
  },

  toggleTask: async (id) => {
    const task = get().tasks.find((t) => t.id === id)
    if (task) {
      await get().updateTask(id, { completed: !task.completed })
    }
  },

  incrementPomodoro: async (id) => {
    const task = get().tasks.find((t) => t.id === id)
    if (task) {
      await get().updateTask(id, {
        completedPomodoros: task.completedPomodoros + 1
      })
    }
  }
}))
