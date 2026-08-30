import { cn } from '../../lib/cn'

interface SlideNavigationProps {
  onPrev: () => void
  onNext: () => void
  onToggleOverview: () => void
  onToggleFullscreen: () => void
  isFullscreen: boolean
  canPrev: boolean
  canNext: boolean
}

function ChromeButton({
  label,
  onClick,
  disabled,
  children,
  wide,
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  children: React.ReactNode
  wide?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={cn(
        'flex h-11 items-center justify-center rounded-full border border-ink-700 text-mute transition-colors duration-200',
        wide ? 'px-5' : 'w-11',
        disabled
          ? 'cursor-not-allowed opacity-30'
          : 'hover:border-ink-500 hover:bg-ink-800 hover:text-chalk',
      )}
    >
      {children}
    </button>
  )
}

const arrow = (dir: 'left' | 'right') => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path
      d={dir === 'left' ? 'M15 5L8 12l7 7' : 'M9 5l7 7-7 7'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export function SlideNavigation({
  onPrev,
  onNext,
  onToggleOverview,
  onToggleFullscreen,
  isFullscreen,
  canPrev,
  canNext,
}: SlideNavigationProps) {
  return (
    <div className="flex items-center gap-3">
      <ChromeButton label="Slide overview (O)" onClick={onToggleOverview} wide>
        <span className="font-mono text-[13px] tracking-[0.16em] uppercase">Overview</span>
      </ChromeButton>
      <ChromeButton
        label={isFullscreen ? 'Exit fullscreen (F)' : 'Enter fullscreen (F)'}
        onClick={onToggleFullscreen}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d={
              isFullscreen
                ? 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'
                : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'
            }
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </ChromeButton>
      <span className="mx-1 h-6 w-px bg-ink-700" aria-hidden />
      <ChromeButton label="Previous slide" onClick={onPrev} disabled={!canPrev}>
        {arrow('left')}
      </ChromeButton>
      <ChromeButton label="Next slide" onClick={onNext} disabled={!canNext}>
        {arrow('right')}
      </ChromeButton>
    </div>
  )
}
