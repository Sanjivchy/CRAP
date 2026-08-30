# C.R.A.P. — 4 Foundational UI Design Principles

An interactive conference talk on **Contrast, Repetition, Alignment and Proximity**,
built for a live audience of frontend developers.

Sixteen slides, five of them playable: each principle gets a bad UI, a good UI, and an
animated transition between them that the presenter drives live.

```bash
npm install
npm run dev      # http://localhost:5173
```

## Presenting

| Key | Action |
| --- | --- |
| `→` / `Space` / `PageDown` | Next slide |
| `←` / `PageUp` | Previous slide |
| `Home` / `End` | First / last slide |
| `F` | Fullscreen |
| `O` / `Esc` | Slide overview (jump anywhere) |

Keys are ignored while focus is inside a demo input, and a mouse-clicked control drops
focus so `Space` still advances the deck.

The deck is authored on a fixed **1600 × 900** canvas and scaled to fit the window
(`useStageScale`), so type sizes and spacing are identical on a laptop and a projector.

Demo state resets whenever you leave and re-enter a slide — rehearse freely.

## The live demos

Each principle demo carries **two worked examples**, switched from the tabs in the mock's
window chrome. The screen example shows the principle inside one layout; the card example
shows it across a set of components. Both flip with the same bad/good toggle.

| Slide | Screen example | Card example | Extra controls |
| --- | --- | --- | --- |
| 5 | Contrast — a *Create Project* form with no hierarchy | Pricing cards with no recommended plan | **Squint test** blurs the mock; only real hierarchy survives |
| 7 | Repetition — a settings page built by three different people | Four project cards, each re-inventing radius, padding and button | Design-token panel flips from chaos to one system |
| 9 | Alignment — a profile form a few pixels off everywhere | Plan cards whose CTAs land wherever the copy stops | **Show alignment grid** — vertical rules on the form, plus a horizontal *action line* on the cards |
| 11 | Proximity — a checkout where every gap is the same size | Team cards whose grid gap is smaller than their own padding | **Show groups** outlines each intended group |
| 12 | Spot the problems — one broken screen, four lenses | — | Each lens outlines only the defects it owns |
| 13 | Fix the interface — the same screen, repaired one principle at a time | — | Step through C → R → A → P, or jump to any step |

Slides 12 and 13 share one component (`ProjectMock`): slide 12 passes a *lens*, slide 13
passes an accumulating set of *fixes*. Each principle owns a distinct set of defects, so
the four fixes compose without fighting each other.

## Structure

```
src/
  components/
    presentation/   Deck, SlideContainer, SlideNavigation, ProgressBar, SlideOverview, SlideFrame
    demo/           DemoSlideLayout, DemoSurface, ProjectMock + the four principle demos
      mocks/        The eight fake product screens the demos switch between
    slides/         One file per slide; PrincipleSlide is the shared template for slides 4/6/8/10
    ui/             Eyebrow, Quote, BeforeAfterToggle, DemoButton, AnnotationList
  data/
    slides.ts       Running order — the single source of truth for the deck
    principles.ts   The four principles and their lens colours
  hooks/            useStageScale, useKeyboardNav, useFullscreen
  lib/motion.ts     One easing curve and one reveal vocabulary for the whole deck
  types/            Slide and principle types
```

To reorder, cut or add a slide, edit `src/data/slides.ts`. The counter, progress bar and
overview all read from it.

## How the bad → good transitions work

The two versions are **the same DOM**, not two trees swapped out. Every mode-dependent
property (font size, weight, colour, radius, height, padding, `x`) is a Motion animated
value, so the audience watches one interface become another instead of seeing a cut.

Two caveats that shaped the code: `order`, `justify-content` and `text-transform` are
discrete — they are set from `style` and the resulting move is animated with Motion's
`layout` prop. And neither `gap` nor `column-gap` is unit-aware in Motion (a numeric target is applied
without `px` and silently ignored), so every spacing animation uses margins.

## Stack

React 19 · TypeScript · Tailwind CSS v4 · Motion (Framer Motion) · Vite
# CRAP
