import { useEffect, useState } from 'react'

// Dark / Light rejim: landing va admin panelda bir xil, localStorage'da saqlanadi
export default function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem('cc-theme') || 'light')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('cc-theme', theme)
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  return { theme, toggle }
}
