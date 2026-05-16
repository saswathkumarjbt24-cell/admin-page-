import styles from './Toast.module.css'
import { useApp } from '../../context/AppContext'

export default function Toast() {
  const { toast } = useApp()

  return (
    <div
      className={styles.toast}
      style={{
        opacity: toast.visible ? 1 : 0,
        background: toast.isError ? '#ef4444' : '#10b981',
      }}
    >
      {toast.msg}
    </div>
  )
}
