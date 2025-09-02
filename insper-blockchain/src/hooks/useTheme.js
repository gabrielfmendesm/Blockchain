import { useEffect, useState } from 'react'

export default function useTheme() {
  const getAttrTheme = () => (
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'red'
      ? 'red'
      : 'default'
  )

  const [theme, setTheme] = useState(getAttrTheme)

  useEffect(() => {
    const updateFromAttr = () => setTheme(getAttrTheme())

    let observer
    if (typeof MutationObserver !== 'undefined') {
      observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === 'attributes' && m.attributeName === 'data-theme') {
            updateFromAttr()
          }
        }
      })
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    }

    const onThemeChange = () => updateFromAttr()
    window.addEventListener('themechange', onThemeChange)

    updateFromAttr()

    return () => {
      window.removeEventListener('themechange', onThemeChange)
      if (observer) observer.disconnect()
    }
  }, [])

  return theme
}
