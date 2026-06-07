import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { is } from '@electron-toolkit/utils'
import { registerTaskHandlers } from './ipc/tasks'
import { registerStatisticsHandlers } from './ipc/statistics'
import { registerSettingsHandlers } from './ipc/settings'
import { registerNotificationHandler } from './notifications'
import { createTray, updateTrayTimer } from './tray'
import type { SessionType } from '../renderer/types'

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 640,
    minWidth: 360,
    minHeight: 500,
    show: false,
    frame: true,
    autoHideMenuBar: true,
    title: 'Pomodoro Timer',
    backgroundColor: '#F5F5F5',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow?.show()
  })

  // HMR for renderer in dev
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// Register IPC handlers
registerTaskHandlers()
registerStatisticsHandlers()
registerSettingsHandlers()
registerNotificationHandler(() => mainWindow)

// Register tray timer IPC
ipcMain.on('set-tray-timer', (_event, timeLeft: number, sessionType: SessionType) => {
  updateTrayTimer(timeLeft, sessionType)
})

// This method will be called when Electron has finished initialization
app.whenReady().then(() => {
  createWindow()

  // Create system tray (must be after app is ready)
  createTray(() => mainWindow)

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
  // cleanup
})

export { mainWindow, updateTrayTimer }
