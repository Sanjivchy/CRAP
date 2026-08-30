import type { PrincipleMeta, Principle } from '../types/presentation'

export const PRINCIPLES: PrincipleMeta[] = [
  {
    key: 'contrast',
    letter: 'C',
    name: 'Contrast',
    tagline: 'Make important things stand out.',
    detail: 'Difference creates focus. If two things are not the same, make them clearly different.',
  },
  {
    key: 'repetition',
    letter: 'R',
    name: 'Repetition',
    tagline: 'Create consistency through reuse.',
    detail: 'Reuse styles, spacing and patterns so the interface teaches itself once.',
  },
  {
    key: 'alignment',
    letter: 'A',
    name: 'Alignment',
    tagline: 'Create visual structure.',
    detail: 'Every element sits on an invisible line shared with something else.',
  },
  {
    key: 'proximity',
    letter: 'P',
    name: 'Proximity',
    tagline: 'Keep related things together.',
    detail: 'Distance is meaning. Group what belongs together, separate what does not.',
  },
]

export const PRINCIPLE_BY_KEY = Object.fromEntries(
  PRINCIPLES.map((p) => [p.key, p]),
) as Record<Principle, PrincipleMeta>

/** Lens colours for the "spot the problem" slide — one hue per principle. */
export const LENS_COLOR: Record<Principle, string> = {
  contrast: '#ff5c38',
  repetition: '#f5b21c',
  alignment: '#38bdf8',
  proximity: '#a78bfa',
}
