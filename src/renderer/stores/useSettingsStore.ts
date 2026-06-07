import { create } from 'zustand'
import type { Settings } from '../types'

const defaultSettings: Settings = {
  pomodoroDuration: 25 * 60,
  shortBreakDuration: 5 * 60,
  longBreakDuration: 15 * 60,
  longBreakInterval: 4,
  autoStartBreaks: true,
  autoStartPomodoros: false,
  notificationsEnabled: true,
  volume: 80
}

interface SettingsState {
  settings: Settings
  loaded: boolean

  loadSettings: () => Promise<void>
  updateSettings: (updates: Partial<Settings>) => Promise<void>
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: defaultSettings,
  loaded: false,

  loadSettings: async () => {
    try {
      const settings = await window.api.getSettings()
      set({ settings, loaded: true })
    } catch {
      set({ loaded: true })
    }
  },

  updateSettings: async (updates) => {
    const current = get().settings
    // Optimistic update
    const merged = { ...current, ...updates }
    set({ settings: merged })
    try {
      const settings = await window.api.updateSettings(updates)
      set({ settings })
    } catch {
      // rollback on error
      set({ settings: current })
    }
  }
}))
