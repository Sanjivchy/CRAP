interface SlideCounterProps {
  current: number
  total: number
  section?: string
  kind: string
}

const pad = (n: number) => String(n).padStart(2, '0')

export function SlideCounter({ current, total, section, kind }: SlideCounterProps) {
  return (
    <div className="flex items-center gap-5 font-mono text-[14px] tracking-[0.2em] uppercase">
      <span className="text-chalk">
        {pad(current + 1)}
        <span className="text-faint"> / {pad(total)}</span>
      </span>
      {section && (
        <>
          <span className="h-3 w-px bg-ink-600" aria-hidden />
          <span className="text-mute">{section}</span>
        </>
      )}
      {kind === 'demo' && (
        <>
          <span className="h-3 w-px bg-ink-600" aria-hidden />
          <span className="flex items-center gap-2 text-accent">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
            Live demo
          </span>
        </>
      )}
    </div>
  )
}
