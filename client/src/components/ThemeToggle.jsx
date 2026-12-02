import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

function ThemeToggle() {
  // Start from whatever the script in index.html already decided
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  )

  function toggleTheme() {
    const nextIsDark = !isDark
    const root = document.documentElement

    // Fade the colors for a moment, unless the visitor prefers reduced motion
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduceMotion) {
      root.classList.add('theme-transition')
      window.setTimeout(() => root.classList.remove('theme-transition'), 300)
    }

    root.classList.toggle('dark', nextIsDark)

    // Remember the choice. Wrapped in try/catch because some browsers
    // block storage (for example in private mode).
    try {
      localStorage.setItem('theme', nextIsDark ? 'dark' : 'light')
    } catch {
      // Ignore: the theme still changes, it just won't be remembered.
    }

    setIsDark(nextIsDark)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-fg transition-colors hover:bg-surface"
    >
      {/* The key makes React replay the animation each time the icon changes */}
      <span key={isDark ? 'sun' : 'moon'} className="inline-flex animate-icon-swap">
        {isDark ? (
          <Sun size={18} aria-hidden="true" />
        ) : (
          <Moon size={18} aria-hidden="true" />
        )}
      </span>
    </button>
  )
}

export default ThemeToggle