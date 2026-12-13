---
name: "FORM Architects — Brutalist Architecture"
description: "Stark, monumental brutalist design system built on raw concrete neutrals, sharp 0px geometry, and high-contrast geometric typography."
---

## Overview

FORM Architects embodies raw structural honesty and monumental restraint. The interface treats digital space like cast-in-place architectural concrete: dark, tactile, unornamented, and governed by strict grid alignment. Every surface is flat and sharp-edged (`0px` radius), relying on tonal contrast, hairline dividers, and commanding typographic scale rather than shadows or decorative flourishes.

The target audience—architectural patrons, cultural institutions, civic planners, and design critics—expects authority, spatial clarity, and effortless access to project dossiers without visual noise.

## Colors

The palette is strictly monochromatic, derived from weathered raw concrete, deep basalt shadows, and stark gallery white. Dark mode is the primary polarity for the studio portfolio, while high-contrast dark ink is used over bright overcast hero photography.

- **Primary:** Stark concrete light (`#C8C6C5`) on dark surfaces for primary actions, active states, and key borders; deep charcoal (`#151616`) on light surfaces.
- **Surfaces:** Layered neutral charcoal tiers (`#141313` → `#1C1B1B` → `#201F1F` → `#2B2A2A`) create structural depth without drop shadows.
- **Outlines:** Crisp 1px hairlines (`#444748` and `#8E9192`) define grid boundaries and rectangular interactive frames.

```yaml
colors:
  light:
    primary: "#151616"
    on-primary: "#FFFFFF"
    primary-container: "#2A2A2A"
    on-primary-container: "#929191"
    secondary: "#5F5E5E"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5E2E1"
    on-secondary-container: "#656464"
    tertiary: "#161614"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#2B2A28"
    on-tertiary-container: "#94918E"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF8F8"
    on-background: "#1C1B1B"
    surface: "#FDF8F8"
    surface-dim: "#DDD9D8"
    surface-bright: "#FDF8F8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3F2"
    surface-container: "#F1EDEC"
    surface-container-high: "#EBE7E7"
    surface-container-highest: "#E5E2E1"
    on-surface: "#1C1B1B"
    surface-variant: "#E0E3E3"
    on-surface-variant: "#444748"
    outline: "#747878"
    outline-variant: "#C4C7C7"
    inverse-surface: "#313030"
    inverse-on-surface: "#F4F0EF"
    inverse-primary: "#C8C6C5"
  dark:
    primary: "#C8C6C5"
    on-primary: "#303030"
    primary-container: "#2A2A2A"
    on-primary-container: "#929191"
    secondary: "#C9C6C5"
    on-secondary: "#313030"
    secondary-container: "#474646"
    on-secondary-container: "#B7B4B4"
    tertiary: "#C9C6C3"
    on-tertiary: "#31302E"
    tertiary-container: "#2B2A28"
    on-tertiary-container: "#94918E"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141313"
    on-background: "#E5E2E1"
    surface: "#141313"
    surface-dim: "#141313"
    surface-bright: "#3A3939"
    surface-container-lowest: "#0E0E0E"
    surface-container-low: "#1C1B1B"
    surface-container: "#201F1F"
    surface-container-high: "#2B2A2A"
    surface-container-highest: "#353434"
    on-surface: "#E5E2E1"
    surface-variant: "#444748"
    on-surface-variant: "#C4C7C7"
    outline: "#8E9192"
    outline-variant: "#444748"
    inverse-surface: "#E5E2E1"
    inverse-on-surface: "#313030"
    inverse-primary: "#5F5E5E"
```

## Typography

A three-voice brutalist typographic system: **Afacad Flux** for monumental uppercase architectural headlines, **Instrument Sans** for clean editorial descriptions, and **Spline Sans Mono** for technical metadata, coordinates, years, and structural captions.

```yaml
typography:
  display-xl:
    fontFamily: "Afacad Flux"
    fontSize: 72px
    fontWeight: 800
    lineHeight: 68px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Afacad Flux"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Afacad Flux"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Afacad Flux"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0.25px
  headline-sm:
    fontFamily: "Afacad Flux"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0.5px
  title-lg:
    fontFamily: "Afacad Flux"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.5px
  title-md:
    fontFamily: "Afacad Flux"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.75px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.75px
  label-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

The layout uses a full-bleed architectural grid on desktop (`1280px` and wider) with a `1440px` max-width container for inner sections, collapsing cleanly to a single-column stack on mobile. A strict `4px` / `8px` spacing scale governs all gutters, card padding, and section rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Strictly flat tonal layering with zero drop shadows. Hierarchy is established exclusively through surface value steps (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) and crisp 1px `outline-variant` borders. Glassmorphism and backdrop blurs are forbidden.

## Shapes

Uncompromising brutalist geometry: every button, card, badge, input, and modal uses `0px` square corners.

```yaml
rounded:
  none: 0px
  sm: 0px
  DEFAULT: 0px
  md: 0px
  lg: 0px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and restrained. Hover transitions on architectural cards and buttons resolve in `150ms`–`250ms` using `transform` and `opacity` only. Nothing bounces, pulses, or loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Authoritative, laconic, architectural. Avoid marketing fluff or buzzwords.
- **Capitalisation:** All-caps for studio wordmark, navigation items, section headers, and project titles; sentence case for technical metadata and architectural narratives.
- **Numbers:** Use `tabular-nums` for all years (`2022`, `2023`, `2024`), square meterage, and structural dimensions.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
