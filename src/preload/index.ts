import { contextBridge, ipcRenderer } from 'electron'
import type { Api } from '../renderer/types'

const api: Api = {
  getTasks: () => ipcRenderer.invoke('get-tasks'),
  addTask: (title) => ipcRenderer.invoke('add-task', title),
  updateTask: (id, updates) => ipcRenderer.invoke('update-task', id, updates),
  deleteTask: (id) => ipcRenderer.invoke('delete-task', id),
  getTodayRecords: () => ipcRenderer.invoke('get-today-records'),
  getWeekRecords: () => ipcRenderer.invoke('get-week-records'),
  saveRecord: (record) => ipcRenderer.invoke('save-record', record),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (updates) => ipcRenderer.invoke('update-settings', updates),
  sendNotification: (title, body) => ipcRenderer.invoke('send-notification', title, body),
  setTrayTimer: (timeLeft, sessionType) => ipcRenderer.send('set-tray-timer', timeLeft, sessionType)
}

contextBridge.exposeInMainWorld('api', api)
