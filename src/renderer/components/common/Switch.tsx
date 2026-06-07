import styles from './Switch.module.css'

interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
}

export default function Switch({ checked, onChange }: SwitchProps) {
  return (
    <button
      className={`${styles.switch} ${checked ? styles.checked : ''}`}
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
    >
      <div className={styles.thumb} />
    </button>
  )
}
