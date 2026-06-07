import { Tray, Menu, BrowserWindow, nativeImage, app } from 'electron'
import type { SessionType } from '../renderer/types'

let tray: Tray | null = null
let getWindow: () => BrowserWindow | null

const sessionLabels: Record<SessionType, string> = {
  pomodoro: '🍅 专注中',
  shortBreak: '☕ 短休',
  longBreak: '🌴 长休'
}

function createTrayIcon(): nativeImage {
  // Generate a simple 16x16 red circle PNG
  const size = 16
  const buf = Buffer.alloc(size * size * 4)
  const cx = size / 2
  const cy = size / 2
  const r = 6

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4
      const dx = x - cx
      const dy = y - cy
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist <= r) {
        // Red fill
        buf[i] = 231     // R
        buf[i + 1] = 76  // G
        buf[i + 2] = 60  // B
        buf[i + 3] = 255 // A
      } else if (dist <= r + 0.5) {
        // Anti-alias edge
        const alpha = Math.round(255 * (r + 0.5 - dist))
        buf[i] = 231
        buf[i + 1] = 76
        buf[i + 2] = 60
        buf[i + 3] = alpha
      } else {
        buf[i + 3] = 0 // transparent
      }
    }
  }

  return nativeImage.createFromBuffer(buf, { width: size, height: size })
}

export function createTray(windowGetter: () => BrowserWindow | null): void {
  getWindow = windowGetter

  const icon = createTrayIcon()
  tray = new Tray(icon)

  const updateMenu = (): void => {
    if (!tray) return

    const contextMenu = Menu.buildFromTemplate([
      {
        label: '显示窗口',
        click: (): void => {
          const win = getWindow()
          if (win) {
            win.show()
            win.focus()
          }
        }
      },
      { type: 'separator' },
      {
        label: '退出',
        click: (): void => {
          app.quit()
        }
      }
    ])

    tray.setContextMenu(contextMenu)
    tray.setToolTip('Pomodoro Timer')
  }

  tray.on('click', () => {
    const win = getWindow()
    if (win) {
      if (win.isVisible()) {
        win.hide()
      } else {
        win.show()
        win.focus()
      }
    }
  })

  updateMenu()
}

export function updateTrayTimer(timeLeft: number, sessionType: SessionType): void {
  if (!tray) return

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const timeStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  tray.setToolTip(`${sessionLabels[sessionType]} - ${timeStr}`)
}
