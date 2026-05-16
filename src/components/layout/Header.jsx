import styles from './Header.module.css'
import { useApp } from '../../context/AppContext'

export default function Header({ showBack = false }) {
  const { navigate, darkMode, toggleDark } = useApp()

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {showBack ? (
          <button className={styles.backBtn} onClick={() => navigate('dashboard')}>
            ← Back
          </button>
        ) : (
          <div className={styles.title}>
            PCDP Portal{' '}
            <span className={styles.adminBadge}>Admin</span>
          </div>
        )}
      </div>

      <div className={styles.right}>
        <button className={styles.darkBtn} onClick={toggleDark}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>

        {!showBack && (
          <div className={styles.adminInfo}>
            <div className={styles.avatar}>AD</div>
            <div>
              <div className={styles.adminName}>ADMIN</div>
              <div className={styles.adminDept}>BIT · Super Admin</div>
            </div>
          </div>
        )}

        {showBack && (
          <div className={styles.avatar}>AD</div>
        )}
      </div>
    </header>
  )
}
