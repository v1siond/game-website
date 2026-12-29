'use client'

import { useSyncExternalStore } from 'react'
import { THEME_KEY, type Theme } from '@/lib/plain/theme'
import { writeStored } from '@/lib/storage'

const root = () => document.documentElement

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(root(), { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

const readTheme = () => (root().dataset.theme as Theme | undefined) ?? null

const toggled: Record<Theme, Theme> = { light: 'dark', dark: 'light' }

// The theme the head script set is the state; the switch flips it and keeps the choice for the next visit.
export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => null)

  const flip = () => {
    const next = toggled[theme ?? 'light']
    root().dataset.theme = next
    writeStored('local', THEME_KEY, next)
  }

  return (
    <button
      type="button"
      onClick={flip}
      aria-pressed={theme ? theme === 'dark' : undefined}
      className="group inline-flex min-h-11 items-center gap-2 rounded px-2 font-mono text-ink underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-current"
    >
      <span aria-hidden="true" className="relative inline-block h-5 w-9 rounded-full border-2 border-ink">
        <span className="absolute left-0.5 top-0.5 size-3 rounded-full bg-ink transition-transform group-aria-pressed:translate-x-4" />
      </span>
      Dark mode
    </button>
  )
}
