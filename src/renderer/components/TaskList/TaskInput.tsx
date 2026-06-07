import { useState } from 'react'
import styles from './TaskInput.module.css'

interface TaskInputProps {
  onAdd: (title: string) => Promise<unknown>
}

export default function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState('')
  const [adding, setAdding] = useState(false)

  const handleSubmit = async () => {
    const trimmed = value.trim()
    if (!trimmed || adding) return

    setAdding(true)
    await onAdd(trimmed)
    setValue('')
    setAdding(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        type="text"
        placeholder="添加一个新任务..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={adding}
      />
      <button
        className={styles.btn}
        onClick={handleSubmit}
        disabled={!value.trim() || adding}
      >
        +
      </button>
    </div>
  )
}
