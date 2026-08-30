import type { ComponentType } from 'react'

/** The four principles, used as a key across demos, lenses and fix steps. */
export type Principle = 'contrast' | 'repetition' | 'alignment' | 'proximity'

export interface PrincipleMeta {
  key: Principle
  letter: 'C' | 'R' | 'A' | 'P'
  name: string
  tagline: string
  /** Longer one-liner revealed on the introduction slide. */
  detail: string
}

/**
 * `concept` slides explain, `demo` slides are playable. The deck chrome uses the
 * kind to label the slide and to decide whether to show the "live demo" marker.
 */
export type SlideKind = 'cover' | 'concept' | 'demo' | 'closing'

export interface SlideDefinition {
  id: string
  kind: SlideKind
  /** Short label for the overview grid and presenter chrome. */
  label: string
  /** Section this slide belongs to, e.g. "Contrast". */
  section?: string
  Component: ComponentType
}

export type Direction = 1 | -1
