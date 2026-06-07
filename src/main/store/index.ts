import Store from 'electron-store'
import type { AppData, Settings, Task, PomodoroRecord } from '../../renderer/types'

const defaults: AppData = {
  tasks: [],
  records: [],
  settings: {
    pomodoroDuration: 25 * 60,
    shortBreakDuration: 5 * 60,
    longBreakDuration: 15 * 60,
    longBreakInterval: 4,
    autoStartBreaks: true,
    autoStartPomodoros: false,
    notificationsEnabled: true,
    volume: 80
  }
}

const store = new Store<AppData>({
  defaults,
  name: 'pomodoro-data'
})

export function getTasks(): Task[] {
  return store.get('tasks', [])
}

export function setTasks(tasks: Task[]): void {
  store.set('tasks', tasks)
}

export function getRecords(): PomodoroRecord[] {
  return store.get('records', [])
}

export function addRecord(record: PomodoroRecord): void {
  const records = store.get('records', [])
  records.push(record)
  store.set('records', records)
}

export function getRecordsForDate(dateStr: string): PomodoroRecord[] {
  const records = store.get('records', [])
  return records.filter(r => {
    const d = new Date(r.startTime)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}` === dateStr
  })
}

export function getAllRecords(): PomodoroRecord[] {
  return store.get('records', [])
}

export function getSettings(): Settings {
  return store.get('settings', defaults.settings)
}

export function updateSettings(updates: Partial<Settings>): Settings {
  const current = store.get('settings', defaults.settings)
  const updated = { ...current, ...updates }
  store.set('settings', updated)
  return updated
}

export default store
