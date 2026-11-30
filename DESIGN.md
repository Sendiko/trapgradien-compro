---
name: "TrapGradien Eco-Tech"
description: "Calm, trustworthy eco-tech design system for TrapGradien's IoT air quality monitoring platform, pairing deep forest green and soft mint with Inter and Source Code Pro."
---

## Overview

TrapGradien's design system balances calm environmental stewardship with precision IoT telemetry. Built for facility managers, researchers, and urban air quality teams, the interface uses generous off-white breathing room, deep forest green anchors, and crisp monospaced data readouts to make live sensor networks feel approachable, transparent, and reliable.

The visual language is **Clean Modern Eco-Tech**: soft 16px rounded cards, subtle diffused shadows, pill-shaped actions and status tags, and a strict typographic distinction between human-readable Inter copy and technical Source Code Pro telemetry.

## Colors

The palette pairs a deep forest green primary (`#2F5D2E`) with a soft mint accent (`#E3F0DC`) over a calm off-white canvas (`#F7F9F7`) and dark charcoal typography (`#191C1B`).

- **Primary (`#2F5D2E`):** Anchors primary calls to action, active navigation indicators, and key telemetry highlights.
- **Accent (`#E3F0DC`):** Soft mint container fill for feature icon badges, status pills, and subtle section callouts.
- **Surface (`#F7F9F7`):** Off-white page canvas that reduces glare and gives sensor cards room to breathe.
- **Surface Container (`#FFFFFF`):** Crisp white card surface that lifts above the off-white ground with soft ambient elevation.

```yaml
colors:
  primary: "#2F5D2E"
  on-primary: "#FFFFFF"
  accent: "#E3F0DC"
  on-accent: "#141E12"
  surface: "#F7F9F7"
  surface-container-low: "#EFF1EF"
  surface-container: "#FFFFFF"
  surface-container-high: "#E8F5E1"
  on-surface: "#191C1B"
  on-surface-variant: "#444746"
  outline: "#72796E"
  outline-variant: "#DEE5D8"
  success: "#225023"
  on-success: "#FFFFFF"
  warning: "#8A5A00"
  on-warning: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

**Inter** handles all headlines, navigation, and body copy for clean legibility at any scale. **Source Code Pro** is reserved for numeric telemetry, sensor IDs, AQI readings, timestamps, and technical labels to reinforce hardware precision.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-lg:
    fontFamily: "Source Code Pro"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The desktop landing page uses a centered **1280px max-width container** inside a **1440px desktop frame** with generous vertical section rhythm (`80px`–`96px` between major bands) and `24px`–`32px` grid gutters. An 8px base spacing scale keeps cards, buttons, and telemetry rows aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 80px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal contrast between the `#F7F9F7` off-white canvas and `#FFFFFF` cards, paired with subtle `outline-variant` (`#DEE5D8`) hairline borders and soft, low-opacity ambient shadows (`shadow-sm` / `shadow-md`). Avoid heavy dark drop shadows or frosted glass blurs.

## Shapes

All content cards, device comparison panels, and phone mockup frames use **16px (`rounded-lg`)** or **24px (`rounded-xl`)** corners. All primary buttons, secondary buttons, status badges, and feature tags are **pill-shaped (`rounded-full`)**.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are calm and responsive. Hover states and button feedback resolve within `150ms` using `ease-out`, while device mockups or carousel transitions settle smoothly over `250ms`. Only `transform`, `opacity`, and color properties animate.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is **clear, grounded, and technical without jargon**. Headings use sentence case. Action buttons use concrete verb phrases (`Download App`, `Watch Demo`, `Compare Units`). Numeric metrics—AQI scores, PM2.5 in `µg/m³`, battery percentages, and node IDs—always render in monospace with `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
