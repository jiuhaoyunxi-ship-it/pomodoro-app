import { ipcMain } from 'electron'
import { getSettings, updateSettings } from '../store'
import type { Settings } from '../../../renderer/types'

export function registerSettingsHandlers(): void {
  ipcMain.handle('get-settings', (): Settings => {
    return getSettings()
  })

  ipcMain.handle('update-settings', (_event, updates: Partial<Settings>): Settings => {
    return updateSettings(updates)
  })
}
