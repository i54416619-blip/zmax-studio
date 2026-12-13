---
name: "Aurora & Oak"
description: "Warm Scandinavian architectural and interior design studio system pairing deep charcoal framing, muted bronze bands, and editorial serif typography."
---

## Overview

Aurora & Oak is a Scandinavian interior architecture and residential design studio. The visual language balances tactile warmth with architectural restraint: deep matte charcoal framing, sun-washed plaster and oak neutrals, and muted bronze accents that let full-bleed interior photography take center stage.

The aesthetic is **Minimalist Editorial**—generous photographic immersion, crisp rectangular geometry with zero decorative clutter, and refined serif-and-sans typographic hierarchy.

## Colors

The palette anchors on a warm matte charcoal (`#292623`) for structural navigation and editorial callout panels, paired with a muted bronze (`#8C7250`) for project showcase bands and warm gold (`#C4A681`) for subtle active indicators and outlined actions.

- **Charcoal & Bronze:** Structural framing and showcase bands that stay consistent across light and dark contexts.
- **Primary & Neutral:** Derived warm earth tones for surfaces, borders, and accessible text pairings.

```yaml
colors:
  charcoal: "#292623"
  on-charcoal: "#F6F0EB"
  bronze: "#8C7250"
  on-bronze: "#FFFFFF"
  warm-gold: "#C4A681"
  light:
    primary: "#725A3A"
    on-primary: "#FFFFFF"
    primary-container: "#8C7250"
    on-primary-container: "#FFFFFF"
    secondary: "#615E5A"
    on-secondary: "#FFFFFF"
    secondary-container: "#E4DFDA"
    on-secondary-container: "#65625E"
    tertiary: "#4E5F73"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#67788D"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F2"
    on-background: "#1F1B15"
    surface: "#FFF8F2"
    surface-dim: "#E1D9CF"
    surface-bright: "#FFF8F2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FBF2E8"
    surface-container: "#F5EDE3"
    surface-container-high: "#EFE7DD"
    surface-container-highest: "#EAE1D7"
    on-surface: "#1F1B15"
    surface-variant: "#EEE0D3"
    on-surface-variant: "#4E453C"
    outline: "#7F756B"
    outline-variant: "#D1C4B8"
    inverse-surface: "#343029"
    inverse-on-surface: "#F8EFE5"
    inverse-primary: "#E1C19A"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#E1C19A"
    on-primary: "#402D11"
    primary-container: "#8C7250"
    on-primary-container: "#FFFFFF"
    secondary: "#CBC6C1"
    on-secondary: "#32302D"
    secondary-container: "#4B4945"
    on-secondary-container: "#BCB8B3"
    tertiary: "#B7C8DF"
    on-tertiary: "#213244"
    tertiary-container: "#67788D"
    on-tertiary-container: "#FFFFFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#16130D"
    on-background: "#EAE1D7"
    surface: "#16130D"
    surface-dim: "#16130D"
    surface-bright: "#3D3932"
    surface-container-lowest: "#110E08"
    surface-container-low: "#1F1B15"
    surface-container: "#231F19"
    surface-container-high: "#2D2923"
    surface-container-highest: "#38342E"
    on-surface: "#EAE1D7"
    surface-variant: "#4E453C"
    on-surface-variant: "#D1C4B8"
    outline: "#9A8F84"
    outline-variant: "#4E453C"
    inverse-surface: "#EAE1D7"
    inverse-on-surface: "#343029"
    inverse-primary: "#725A3A"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

This design system pairs **EB Garamond** for editorial display titles and brand wordmarks with **Lato** for navigation, project metadata, and body copy, plus **Spline Sans Mono** for architectural coordinates or tabular figures.

```yaml
typography:
  display-lg:
    fontFamily: "EB Garamond"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 58px
    letterSpacing: 3px
  display-lg-mobile:
    fontFamily: "EB Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: 2px
  headline-lg:
    fontFamily: "EB Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 2.5px
  headline-md:
    fontFamily: "EB Garamond"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 1.5px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.25px
  title-sm:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1.2px
  body-md:
    fontFamily: "Lato"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.2px
  body-sm:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 1.5px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.6px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The desktop experience uses a full-bleed edge-to-edge architectural canvas (`1280px+`) anchored by a slim `64px` top navigation bar and overlapping horizontal showcase bands. Spacing follows an `8px` base unit (`4px` half-step for fine hairline adjustments).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 40px
```

## Elevation & Depth

Depth is achieved through **tonal surface layering** and subtle scrims rather than heavy drop shadows. Photographic cards rest directly on muted bronze bands, while editorial copy panels sit in solid matte charcoal with crisp edges.

## Shapes

Architectural sharpness defines the shape language: zero corner rounding (`0px`) on photographic cards, showcase bands, and outlined rectangular action buttons.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 0px
  md: 4px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, unhurried, and architectural. Hover transitions on navigation links and outlined buttons resolve in `200ms` with a smooth `ease-out` curve; image scale transitions on project cards settle gently without abrupt snapping.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Understated, curated, architectural—concise phrases without marketing hype.
- **Capitalisation:** All-caps wide-tracked serif for studio wordmark and hero headings (`AURORA & OAK`, `OUR WORK`); uppercase sans for project titles and outlined buttons (`OAKDALE RESIDENCE`, `EXPLORE ALL PROJECTS`); sentence case or italic descriptors for project subtitles (*Modern Scandinavian Living*).
- **Do's and Don'ts:**
  - Do keep card edges and buttons sharp (`rounded-none`).
  - Do not add drop shadows, rounded pill badges, or glassmorphic blurs over the photography.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
