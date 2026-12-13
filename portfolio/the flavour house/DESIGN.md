---
name: "NOIR — Nocturnal Fine Dining"
description: "An editorial dark-mode design system for NOIR, a Michelin-starred tasting menu restaurant, pairing Didone serif display typography with architectural hairline grids and warm candlelight brass accents."
---

## Overview

NOIR is an editorial, nocturnal fine-dining experience crafted for discerning guests exploring a Michelin-starred tasting menu, sommelier pairings, and table reservations. The interface evokes a quiet, candlelit dining room: deep obsidian slate surfaces, crisp architectural hairline dividers, high-contrast Didone serif headings, and restrained antique brass accents. Every element gives breathing room to chiaroscuro food and wine photography.

## Colors

The palette anchors on deep obsidian slate (`#121315`) rather than pure black to prevent text halation, paired with warm antique brass (`#B89B6A` / `#E2C28E`) for course numerals, active navigation underlines, and primary reservation actions.

- **Primary:** Warm antique brass for key interactive actions, active states, and course numerals.
- **Surface & Hairlines:** Deep neutral slate layers (`#121315` to `#1F2022`) separated by subtle `#4D463B` hairline grid rules.

```yaml
colors:
  accent: "#B89B6A"
  light:
    primary: "#735B30"
    on-primary: "#FFFFFF"
    primary-container: "#B89B6A"
    on-primary-container: "#47330B"
    secondary: "#695D48"
    on-secondary: "#FFFFFF"
    secondary-container: "#EFDDC3"
    on-secondary-container: "#6E614C"
    surface: "#FAF9FB"
    surface-container-low: "#F5F3F6"
    surface-container: "#EFEDF0"
    on-surface: "#1B1C1E"
    on-surface-variant: "#4D463B"
    outline: "#7F7669"
    outline-variant: "#D0C5B6"
  dark:
    primary: "#E2C28E"
    on-primary: "#402D06"
    primary-container: "#B89B6A"
    on-primary-container: "#47330B"
    secondary: "#D5C4AB"
    on-secondary: "#392F1D"
    secondary-container: "#514532"
    on-secondary-container: "#C3B39A"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#121315"
    on-background: "#E3E2E4"
    surface: "#121315"
    surface-dim: "#121315"
    surface-bright: "#38393B"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1B1C1E"
    surface-container: "#1F2022"
    surface-container-high: "#292A2C"
    on-surface: "#E3E2E4"
    on-surface-variant: "#D0C5B6"
    outline: "#998F82"
    outline-variant: "#4D463B"
    scrim: "#000000"
```

## Typography

**Playfair** provides sculpted, high-contrast Didone serif authority for the `NOIR` wordmark, hero dish titles, section headings, and numbered tasting courses. **Poppins** handles uppercase tracked navigation, ingredient descriptions, and interactive controls with clean geometric clarity. **Spline Sans Mono** is reserved for vintage years, Michelin citations, and tabular pricing.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 54px
    letterSpacing: 2.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: 1.5px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: 2px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 1.2px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 1.5px
  headline-sm:
    fontFamily: "Playfair"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 1px
  title-md:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 1.5px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 300
    lineHeight: 26px
    letterSpacing: 0.2px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 300
    lineHeight: 22px
    letterSpacing: 0.2px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 300
    lineHeight: 20px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 2px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 1.5px
```

## Layout & Spacing

Desktop layouts use a full-bleed hero followed by an architectural 12-column framed grid (`max-w-[1280px]`) with continuous `1px` vertical and horizontal hairline rules. Spacing follows a strict 8px rhythm with generous vertical section breathing room.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Depth is achieved through **low-contrast architectural hairlines** (`outline-variant` at `1px`) and subtle tonal surface stepping (`surface` → `surface-container-low` → `surface-container`) rather than drop shadows. Hero and photography overlays use a directional dark scrim so ivory typography remains effortlessly legible.

## Shapes

Sharp, tailored architectural edges reinforce the editorial print aesthetic. Containers, buttons, and image frames remain crisp (`0px`–`2px`), with `full` reserved strictly for subtle status indicators.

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

Motion is unhurried and deliberate, echoing the pace of a tasting menu. Hover underlines and border transitions land softly, while modal drawers and course detail reveals decelerate smoothly.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is restrained, sensory, and concise. Navigation links, section headings, and dish titles use uppercase with generous letter-spacing (`TASTING MENU`, `THE FOREST FLOOR`, `THE GRAND TASTING MENU`). Course descriptions list three to four key ingredients in lowercase sentence fragments without marketing superlatives. Action buttons use clear verbs (`Reserve a Table`, `Explore Pairing`, `View Full Menu`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
