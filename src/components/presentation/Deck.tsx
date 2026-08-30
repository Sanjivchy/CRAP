import { useCallback, useEffect, useState } from 'react'

import { useFullscreen } from '../../hooks/useFullscreen'
import { useKeyboardNav } from '../../hooks/useKeyboardNav'
import type { Direction, SlideDefinition } from '../../types/presentation'
import { ProgressBar } from './ProgressBar'
import { SlideContainer } from './SlideContainer'
import { SlideCounter } from './SlideCounter'
import { SlideNavigation } from './SlideNavigation'
import { SlideOverview } from './SlideOverview'

interface DeckProps {
  slides: SlideDefinition[]
}

export function Deck({ slides }: DeckProps) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<Direction>(1)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen()

  const goTo = useCallback(
    (next: number) => {
      setIndex((prev) => {
        const clamped = Math.max(0, Math.min(slides.length - 1, next))
        if (clamped === prev) return prev
        setDirection(clamped > prev ? 1 : -1)
        return clamped
      })
    },
    [slides.length],
  )

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useKeyboardNav({
    onNext: () => (overviewOpen ? setOverviewOpen(false) : next()),
    onPrev: () => (overviewOpen ? setOverviewOpen(false) : prev()),
    onFirst: () => goTo(0),
    onLast: () => goTo(slides.length - 1),
    onToggleOverview: () => setOverviewOpen((open) => !open),
    onToggleFullscreen: toggleFullscreen,
  })

  // A mouse-clicked control should not keep focus, or Space would re-trigger it
  // instead of advancing the deck. Keyboard activation (detail === 0) is spared.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.detail === 0) return
      const button = (event.target as HTMLElement | null)?.closest?.('button')
      if (button instanceof HTMLElement) button.blur()
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const slide = slides[index]

  return (
    <div className="relative flex h-full w-full flex-col">
      <SlideContainer slide={slide} direction={direction} />

      <footer className="flex shrink-0 flex-col">
        <div className="flex h-[76px] items-center justify-between px-[52px]">
          <SlideCounter
            current={index}
            total={slides.length}
            section={slide.section}
            kind={slide.kind}
          />
          <SlideNavigation
            onPrev={prev}
            onNext={next}
            onToggleOverview={() => setOverviewOpen((open) => !open)}
            onToggleFullscreen={toggleFullscreen}
            isFullscreen={isFullscreen}
            canPrev={index > 0}
            canNext={index < slides.length - 1}
          />
        </div>
        <ProgressBar current={index} total={slides.length} />
      </footer>

      <SlideOverview
        open={overviewOpen}
        slides={slides}
        current={index}
        onSelect={(target) => {
          goTo(target)
          setOverviewOpen(false)
        }}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  )
}
