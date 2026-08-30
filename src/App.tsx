import { Deck } from './components/presentation/Deck'
import { slides } from './data/slides'
import { STAGE_HEIGHT, STAGE_WIDTH, useStageScale } from './hooks/useStageScale'

export function App() {
  const scale = useStageScale()

  return (
    <main className="flex h-full w-full items-center justify-center overflow-hidden bg-ink-950">
      <div
        className="relative shrink-0 overflow-hidden bg-ink-950 stage-texture"
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* One soft light source, top-left, so the stage has depth without gradient noise. */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(900px 520px at 12% -6%, rgba(255, 92, 56, 0.10), transparent 65%)',
          }}
          aria-hidden
        />
        <div className="relative h-full w-full">
          <Deck slides={slides} />
        </div>
      </div>
    </main>
  )
}
