import { cn } from '../../lib/cn'

interface DemoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
  tone?: string
}

/** Secondary control that sits in a demo toolbar (grid overlay, squint test…). */
export function DemoButton({ active, tone, className, children, ...rest }: DemoButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        'rounded-full border px-6 py-3 font-mono text-[14px] tracking-[0.12em] whitespace-nowrap uppercase transition-colors duration-200',
        active
          ? 'border-transparent text-ink-950'
          : 'border-ink-700 bg-ink-850 text-mute hover:border-ink-600 hover:text-chalk',
        className,
      )}
      style={active ? { backgroundColor: tone ?? 'var(--color-chalk)' } : undefined}
      {...rest}
    >
      {children}
    </button>
  )
}
