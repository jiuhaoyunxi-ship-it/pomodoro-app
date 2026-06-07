import { ipcMain, Notification, BrowserWindow } from 'electron'

let getWindow: () => BrowserWindow | null

export function registerNotificationHandler(windowGetter: () => BrowserWindow | null): void {
  getWindow = windowGetter

  ipcMain.handle('send-notification', (_event, title: string, body: string): void => {
    if (!Notification.isSupported()) return

    const notification = new Notification({
      title,
      body,
      silent: false
    })

    notification.on('click', () => {
      const win = getWindow()
      if (win) {
        if (win.isMinimized()) win.restore()
        win.focus()
      }
    })

    notification.show()
  })
}
