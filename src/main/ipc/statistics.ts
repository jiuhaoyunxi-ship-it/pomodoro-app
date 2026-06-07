import { ipcMain } from 'electron'
import { getRecordsForDate, getAllRecords, addRecord } from '../store'
import type { PomodoroRecord } from '../../../renderer/types'

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function registerStatisticsHandlers(): void {
  ipcMain.handle('get-today-records', (): PomodoroRecord[] => {
    const today = formatDate(new Date())
    return getRecordsForDate(today)
  })

  ipcMain.handle('get-week-records', (): PomodoroRecord[] => {
    return getAllRecords()
  })

  ipcMain.handle('save-record', (_event, record: PomodoroRecord): void => {
    addRecord(record)
  })
}
