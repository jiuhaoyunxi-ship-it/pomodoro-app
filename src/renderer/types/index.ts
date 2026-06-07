export interface Task {
  id: string
  title: string
  completed: boolean
  estimatedPomodoros: number
  completedPomodoros: number
  createdAt: number
  completedAt: number | null
}

export interface PomodoroRecord {
  id: string
  taskId: string | null
  type: 'pomodoro' | 'shortBreak' | 'longBreak'
  startTime: number
  endTime: number
  duration: number
  completed: boolean
}

export interface Settings {
  pomodoroDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number
  autoStartBreaks: boolean
  autoStartPomodoros: boolean
  notificationsEnabled: boolean
  volume: number
}

export interface AppData {
  tasks: Task[]
  records: PomodoroRecord[]
  settings: Settings
}

export type SessionType = 'pomodoro' | 'shortBreak' | 'longBreak'

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed'

export interface Api {
  getTasks: () => Promise<Task[]>
  addTask: (title: string) => Promise<Task>
  updateTask: (id: string, updates: Partial<Task>) => Promise<Task>
  deleteTask: (id: string) => Promise<void>
  getTodayRecords: () => Promise<PomodoroRecord[]>
  getWeekRecords: () => Promise<PomodoroRecord[]>
  saveRecord: (record: PomodoroRecord) => Promise<void>
  getSettings: () => Promise<Settings>
  updateSettings: (updates: Partial<Settings>) => Promise<Settings>
  sendNotification: (title: string, body: string) => Promise<void>
  setTrayTimer: (timeLeft: number, sessionType: SessionType) => void
}
