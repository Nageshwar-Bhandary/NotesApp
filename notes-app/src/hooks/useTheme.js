import { useEffect, useState } from 'react'

const listeners = new Set()

const getPreferredTheme = () => {
  if (typeof window === 'undefined') return 'light'
  return (
    localStorage.getItem('note-theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  )
}

let themeState = getPreferredTheme()

const applyTheme = (theme) => {
  const root = window.document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  localStorage.setItem('note-theme', theme)
}

const setThemeState = (theme) => {
  themeState = theme
  applyTheme(theme)
  listeners.forEach((listener) => listener(themeState))
}

export default function useTheme() {
  const [theme, setTheme] = useState(themeState)

  useEffect(() => {
    applyTheme(themeState)
    const listener = (value) => setTheme(value)
    listeners.add(listener)
    return () => listeners.delete(listener)
  }, [])

  const toggleTheme = () => {
    setThemeState(themeState === 'dark' ? 'light' : 'dark')
  }

  const updateTheme = (value) => {
    setThemeState(value)
  }

  return { theme, toggleTheme, setTheme: updateTheme }
}

