import { AlignmentCardsDemo } from '../components/demo/AlignmentCardsDemo'
import { AlignmentDemo } from '../components/demo/AlignmentDemo'
import { ContrastCardsDemo } from '../components/demo/ContrastCardsDemo'
import { ContrastDemo } from '../components/demo/ContrastDemo'
import { ProximityCardsDemo } from '../components/demo/ProximityCardsDemo'
import { ProximityDemo } from '../components/demo/ProximityDemo'
import { RepetitionCardsDemo } from '../components/demo/RepetitionCardsDemo'
import { RepetitionDemo } from '../components/demo/RepetitionDemo'
import { AlignmentSlide } from '../components/slides/AlignmentSlide'
import { ChallengeSlide } from '../components/slides/ChallengeSlide'
import { ChecklistSlide } from '../components/slides/ChecklistSlide'
import { ContrastSlide } from '../components/slides/ContrastSlide'
import { DeveloperSlide } from '../components/slides/DeveloperSlide'
import { FinalSlide } from '../components/slides/FinalSlide'
import { IntroductionSlide } from '../components/slides/IntroductionSlide'
import { ProximitySlide } from '../components/slides/ProximitySlide'
import { RepetitionSlide } from '../components/slides/RepetitionSlide'
import { TitleSlide } from '../components/slides/TitleSlide'
import { TransformationSlide } from '../components/slides/TransformationSlide'
import { WhyCareSlide } from '../components/slides/WhyCareSlide'
import type { SlideDefinition } from '../types/presentation'

/**
 * The running order of the talk. Everything else in the app reads from here.
 *
 * Each principle gets three slides: the idea, a demo on a single screen, and a
 * second demo on a set of cards — because the same rule breaks differently
 * inside one layout and across a set of components.
 */
export const slides: SlideDefinition[] = [
  { id: 'title', kind: 'cover', label: 'C.R.A.P.', Component: TitleSlide },
  { id: 'why-care', kind: 'concept', label: 'Why developers care', Component: WhyCareSlide },
  { id: 'introduction', kind: 'concept', label: 'The four principles', Component: IntroductionSlide },

  { id: 'contrast', kind: 'concept', label: 'C — Contrast', section: 'Contrast', Component: ContrastSlide },
  { id: 'contrast-demo', kind: 'demo', label: 'Demo: form', section: 'Contrast', Component: ContrastDemo },
  { id: 'contrast-cards', kind: 'demo', label: 'Demo: pricing cards', section: 'Contrast', Component: ContrastCardsDemo },

  { id: 'repetition', kind: 'concept', label: 'R — Repetition', section: 'Repetition', Component: RepetitionSlide },
  { id: 'repetition-demo', kind: 'demo', label: 'Demo: settings page', section: 'Repetition', Component: RepetitionDemo },
  { id: 'repetition-cards', kind: 'demo', label: 'Demo: project cards', section: 'Repetition', Component: RepetitionCardsDemo },

  { id: 'alignment', kind: 'concept', label: 'A — Alignment', section: 'Alignment', Component: AlignmentSlide },
  { id: 'alignment-demo', kind: 'demo', label: 'Demo: profile form', section: 'Alignment', Component: AlignmentDemo },
  { id: 'alignment-cards', kind: 'demo', label: 'Demo: plan cards', section: 'Alignment', Component: AlignmentCardsDemo },

  { id: 'proximity', kind: 'concept', label: 'P — Proximity', section: 'Proximity', Component: ProximitySlide },
  { id: 'proximity-demo', kind: 'demo', label: 'Demo: checkout form', section: 'Proximity', Component: ProximityDemo },
  { id: 'proximity-cards', kind: 'demo', label: 'Demo: team cards', section: 'Proximity', Component: ProximityCardsDemo },

  { id: 'challenge', kind: 'demo', label: 'Spot the problems', section: 'Challenge', Component: ChallengeSlide },
  { id: 'transformation', kind: 'demo', label: 'Fix the interface', section: 'Challenge', Component: TransformationSlide },

  { id: 'developers', kind: 'concept', label: 'C.R.A.P. in code', section: 'Wrap up', Component: DeveloperSlide },
  { id: 'checklist', kind: 'concept', label: 'Before you ship', section: 'Wrap up', Component: ChecklistSlide },
  { id: 'final', kind: 'closing', label: 'Remember C.R.A.P.', Component: FinalSlide },
]
