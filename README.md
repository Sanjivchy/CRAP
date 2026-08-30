# C.R.A.P. — 4 Foundational UI Design Principles

An interactive conference talk on **Contrast, Repetition, Alignment and Proximity**,
built for a live audience of frontend developers.

Twenty slides, nine of them playable: each principle gets a bad UI, a good UI, and an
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

Every principle gets **two** demos: one inside a single screen, and one across a set of
cards — because the same rule breaks differently in a layout and in a component set.

| Slide | Demo | Extra controls |
| --- | --- | --- |
| 5 | Contrast — a *Create Project* form with no hierarchy | **Squint test** blurs the mock; only real hierarchy survives |
| 6 | Contrast — pricing cards with no recommended plan | Squint test again, now on a set of choices |
| 8 | Repetition — a settings page built by three different people | Design-token panel flips from chaos to one system |
| 9 | Repetition — four project cards, each re-inventing radius, padding and button | Token panel counts the accidental values |
| 11 | Alignment — a profile form a few pixels off everywhere | **Show alignment grid** drops vertical rules over the form |
| 12 | Alignment — plan cards whose CTAs land wherever the copy stops | The grid adds a horizontal *action line* the buttons should share |
| 14 | Proximity — a checkout where every gap is the same size | **Show groups** outlines each intended group |
| 15 | Proximity — team cards whose grid gap is smaller than their own padding | **Show groups** outlines each card |
| 16 | Spot the problems — one broken screen, four lenses | Each lens outlines only the defects it owns |
| 17 | Fix the interface — the same screen, repaired one principle at a time | Step through C → R → A → P, or jump to any step |

Slides 16 and 17 share one component (`ProjectMock`): slide 16 passes a *lens*, slide 17
passes an accumulating set of *fixes*. Each principle owns a distinct set of defects, so
the four fixes compose without fighting each other.

## Structure

```
src/
  components/
    presentation/   Deck, SlideContainer, SlideNavigation, ProgressBar, SlideOverview, SlideFrame
    demo/           DemoSlideLayout, DemoSurface, ProjectMock + eight demo slides
      TokenPanel      Shared by both repetition demos
      mocks/          The eight fake product screens, one per demo slide
    slides/         One file per slide; PrincipleSlide is the shared template for slides 4/7/10/13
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
