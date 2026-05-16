import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [darkMode, setDarkMode] = useState(false)
  const [toast, setToast] = useState({ msg: '', isError: false, visible: false })

  // ── DARK MODE ───────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem('admin-dark')
    if (saved === '1') {
      setDarkMode(true)
    }
  }, [])

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode')
      localStorage.setItem('admin-dark', '1')
    } else {
      document.body.classList.remove('dark-mode')
      localStorage.setItem('admin-dark', '0')
    }
  }, [darkMode])

  const toggleDark = useCallback(() => {
    setDarkMode((prev) => !prev)
  }, [])

  // ── NAVIGATION ──────────────────────────────────────────────
  const navigate = useCallback((pageId) => {
    setCurrentPage(pageId)
    window.scrollTo(0, 0)
  }, [])

  // ── TOAST ───────────────────────────────────────────────────
  const showToast = useCallback((msg, isError = false) => {
    setToast({ msg, isError, visible: true })
    setTimeout(() => {
      setToast({ msg: '', isError: false, visible: false })
    }, 3000)
  }, [])

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigate,
        darkMode,
        toggleDark,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
