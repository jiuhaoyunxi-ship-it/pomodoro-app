import { useEffect } from 'react'
import { useSettingsStore } from '../../stores/useSettingsStore'
import Switch from '../common/Switch'
import styles from './Settings.module.css'

export default function Settings() {
  const { settings, loaded, loadSettings, updateSettings } = useSettingsStore()

  useEffect(() => {
    if (!loaded) loadSettings()
  }, [])

  const handleDurationChange = (
    key: 'pomodoroDuration' | 'shortBreakDuration' | 'longBreakDuration',
    minutes: number
  ) => {
    updateSettings({ [key]: minutes * 60 })
  }

  if (!loaded) {
    return <p className={styles.loading}>加载中...</p>
  }

  return (
    <div className={styles.container}>
      {/* Duration settings */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>时长设置</h3>
        <div className={styles.field}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>🍅 番茄时长</span>
            <span className={styles.fieldValue}>
              {Math.floor(settings.pomodoroDuration / 60)} 分钟
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={60}
            step={5}
            value={Math.floor(settings.pomodoroDuration / 60)}
            onChange={(e) =>
              handleDurationChange('pomodoroDuration', Number(e.target.value))
            }
            className={styles.slider}
          />
        </div>

        <div className={styles.field}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>☕ 短休时长</span>
            <span className={styles.fieldValue}>
              {Math.floor(settings.shortBreakDuration / 60)} 分钟
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            step={1}
            value={Math.floor(settings.shortBreakDuration / 60)}
            onChange={(e) =>
              handleDurationChange('shortBreakDuration', Number(e.target.value))
            }
            className={styles.slider}
          />
        </div>

        <div className={styles.field}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>🌴 长休时长</span>
            <span className={styles.fieldValue}>
              {Math.floor(settings.longBreakDuration / 60)} 分钟
            </span>
          </div>
          <input
            type="range"
            min={10}
            max={30}
            step={5}
            value={Math.floor(settings.longBreakDuration / 60)}
            onChange={(e) =>
              handleDurationChange('longBreakDuration', Number(e.target.value))
            }
            className={styles.slider}
          />
        </div>

        <div className={styles.field}>
          <div className={styles.fieldInfo}>
            <span className={styles.fieldLabel}>🔁 长休间隔</span>
            <span className={styles.fieldValue}>
              {settings.longBreakInterval} 个番茄
            </span>
          </div>
          <input
            type="range"
            min={2}
            max={6}
            step={1}
            value={settings.longBreakInterval}
            onChange={(e) =>
              updateSettings({ longBreakInterval: Number(e.target.value) })
            }
            className={styles.slider}
          />
        </div>
      </div>

      {/* Auto start settings */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>自动化</h3>
        <div className={styles.switchRow}>
          <span>自动开始休息</span>
          <Switch
            checked={settings.autoStartBreaks}
            onChange={(v) => updateSettings({ autoStartBreaks: v })}
          />
        </div>
        <div className={styles.switchRow}>
          <span>自动开始番茄</span>
          <Switch
            checked={settings.autoStartPomodoros}
            onChange={(v) => updateSettings({ autoStartPomodoros: v })}
          />
        </div>
        <div className={styles.switchRow}>
          <span>桌面通知</span>
          <Switch
            checked={settings.notificationsEnabled}
            onChange={(v) => updateSettings({ notificationsEnabled: v })}
          />
        </div>
      </div>
    </div>
  )
}
