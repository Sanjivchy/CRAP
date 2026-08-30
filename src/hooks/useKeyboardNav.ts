import { useEffect, useRef } from 'react'

interface KeyboardNavHandlers {
  onNext: () => void
  onPrev: () => void
  onFirst: () => void
  onLast: () => void
  onToggleOverview: () => void
  onToggleFullscreen: () => void
}

const TYPING_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT'])

function isTyping(el: Element | null): boolean {
  if (!el) return false
  if (TYPING_TAGS.has(el.tagName)) return true
  return el instanceof HTMLElement && el.isContentEditable
}

export function useKeyboardNav(handlers: KeyboardNavHandlers) {
  // Keep the listener stable while always calling the latest handlers.
  const latest = useRef(handlers)
  useEffect(() => {
    latest.current = handlers
  })

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return

      const active = document.activeElement
      // Never hijack keys while the presenter is typing inside a demo input.
      if (isTyping(active)) return

      // Space/Enter belong to a focused control, not to the deck.
      const activatingFocusedControl =
        active?.tagName === 'BUTTON' && (event.key === ' ' || event.key === 'Enter')
      if (activatingFocusedControl) return

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          event.preventDefault()
          latest.current.onNext()
          break
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault()
          latest.current.onPrev()
          break
        case 'Home':
          event.preventDefault()
          latest.current.onFirst()
          break
        case 'End':
          event.preventDefault()
          latest.current.onLast()
          break
        case 'f':
        case 'F':
          event.preventDefault()
          latest.current.onToggleFullscreen()
          break
        case 'o':
        case 'O':
        case 'Escape':
          event.preventDefault()
          latest.current.onToggleOverview()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
