import { useEffect, useState } from 'react'
import './ThemeToggle.css'

const STORAGE_KEY = 'site-theme'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('default')

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    if (saved === 'red') {
      document.documentElement.setAttribute('data-theme', 'red')
      setTheme('red')
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: 'red' } }))
    } else {
      document.documentElement.removeAttribute('data-theme')
      setTheme('default')
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: 'default' } }))
    }
  }, [])

  const toggle = () => {
    const next = theme === 'red' ? 'default' : 'red'
    setTheme(next)
    if (next === 'red') {
      document.documentElement.setAttribute('data-theme', 'red')
      localStorage.setItem(STORAGE_KEY, 'red')
    } else {
      document.documentElement.removeAttribute('data-theme')
      localStorage.removeItem(STORAGE_KEY)
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }))
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label="Trocar tema do site"
      title={theme === 'red' ? 'Voltar para laranja' : 'Mudar para vermelho'}
      onClick={toggle}
    >
      <svg
        className="theme-toggle__icon"
        width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {theme === 'red' ? (
          <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z" stroke="currentColor" strokeWidth="1.8" fill="none"/>
        ) : (
          <>
            <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
            <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <line x1="12" y1="2" x2="12" y2="5"/>
              <line x1="12" y1="19" x2="12" y2="22"/>
              <line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/>
              <line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/>
              <line x1="2" y1="12" x2="5" y2="12"/>
              <line x1="19" y1="12" x2="22" y2="12"/>
              <line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/>
              <line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/>
            </g>
          </>
        )}
      </svg>
    </button>
  )
}
