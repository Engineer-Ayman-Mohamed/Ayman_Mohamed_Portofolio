---
name: "Ayman Mohamed Sharaf Eldin — Engineering Portfolio"
description: "Dark Lime Gradient-ASCII & Static Glassy Blurry design system for a Full-Stack .NET & React/Next.js Engineer."
colors:
  primary: "#BEF264"
  primary-bright: "#D9F99D"
  primary-deep: "#A3E635"
  primary-forest: "#4D7C0F"
  neutral-bg: "#112109"
  neutral-bg-muted: "#172C0C"
  neutral-bg-subtle: "#1F3B11"
  surface-solid: "#182E0D"
  surface-obsidian: "#1E3A10"
  surface-obsidian-soft: "#264815"
  surface-frosted-navbar: "rgba(18, 35, 10, 0.88)"
  surface-prism-active: "rgba(24, 46, 13, 0.94)"
  surface-frosted-hero: "rgba(24, 46, 13, 0.68)"
  surface-frosted-dropdown: "rgba(24, 46, 13, 0.88)"
  surface-modal-backdrop: "rgba(18, 36, 9, 0.38)"
  surface-modal-window: "rgba(24, 46, 13, 0.74)"
  surface-frosted: "rgba(24, 46, 13, 0.72)"
  surface-frosted-lime: "rgba(34, 64, 18, 0.76)"
  surface-frosted-obsidian: "rgba(20, 38, 11, 0.78)"
  surface-frosted-pill: "rgba(42, 78, 22, 0.74)"
  specular-pill: "rgba(236, 252, 203, 0.22)"
  scrollbar-thumb: "#4D7C0F"
  ink: "#FAFFF5"
  ink-muted: "#E3F3D7"
  ink-subtle: "#BEE0A6"
  ink-on-dark: "#0B1605"
  ink-muted-on-dark: "#1A2E05"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.75rem, 1.15rem + 2.5vw, 3.9rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "999px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink-on-dark}"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-bright}"
    textColor: "{colors.ink-on-dark}"
  button-secondary:
    backgroundColor: "{colors.surface-obsidian}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "12px 18px"
  chip-skill:
    backgroundColor: "{colors.surface-obsidian-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
  card-frosted:
    backgroundColor: "{colors.surface-solid}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
---

# Design System: Ayman Mohamed Sharaf Eldin — Engineering Portfolio

## Overview

**Creative North Star: "The Dark-Lime Gradient-ASCII & Static Glass Console"**

This design system combines a rich **Dark Lime** canvas (`#14260B` to `#192F0E`) and an animated ReactBits **Gradient ASCII** field (`. : - = + * # % @`) with **static, glassy, blurry cards** (`rgba(20, 38, 11, 0.56)` with `backdrop-filter: blur(10px)`). By concentrating motion strictly in the background ASCII wave, one-shot component loading reveals, and GSAP navbar-to-section travel animations while keeping cards and skill widgets static at rest, the surface delivers high visual drama with zero scrolling or hover lag.

**Key Characteristics:**
- True Dark Lime base (`#14260B`) — saturated forest-lime rather than pure black — with glowing multi-stop lime ASCII glyphs (`#3F6212` to `#D9F99D`) that scramble near the cursor.
- Static frosted-blur glass widgets (`backdrop-filter: blur(10px)`) with zero mouse-move listeners or 3D tilt repaints.
- Full-viewport (`100dvh`) summarized Hero section and concise 3-column project cards.
- Smooth GSAP section-travel tween (`power3.inOut`) when navigating from the navbar to lower sections.

## Colors

A saturated Dark Lime base illuminated by electric neon lime ASCII waves and crisp off-white lime-tinted ink.

### Primary
- **Electric Lime** (`#A3E635`): Primary CTA fill, active tab indicator, SVG blueprint strokes, and high-intensity ASCII glyphs.
- **Solar Lime Highlight** (`#BEF264`): Hover state elevation on primary lime buttons and peak ASCII wave characters.
- **Chlorophyll Lime** (`#84CC16`): Mid-wave ASCII characters and active border accents.
- **Deep Forest Lime** (`#3F6212`): Base-wave ASCII characters and subtle structural borders.

### Neutral
- **Dark Lime Canvas** (`#14260B`): Primary page background (visibly dark lime, never black).
- **Dark Lime Muted** (`#1A310E`): Secondary background tone.
- **Moss Surface Solid** (`#182D0D`): Modal and solid container background.
- **Elevated Dark Lime** (`#1E3811`): Inner card node background.
- **Soft Lime Pill** (`#264716`): Translucent chip and badge base.
- **Crisp Frost Ink** (`#F4F9EE`): Primary headline and body text.
- **Light Sage Muted** (`#C2D6B4`): Summarized project descriptions and secondary copy.
- **Moss Slate Subtle** (`#97B385`): Metadata captions and timestamps.
- **Dark Lime Ink** (`#0D1906`): High-contrast dark text placed over `#A3E635` lime buttons and badges.

### Named Rules
**The Static-Card Performance Rule.** All project cards and technical skill widgets are static glassy-blurry containers (`backdrop-filter: blur(10px)`) with zero `onPointerMove` listeners, zero 3D tilt transforms, and zero nested `backdrop-filter` passes. Motion belongs strictly to the Gradient ASCII background, initial component loading entrances, and GSAP navbar-to-section travel.

## Typography

**Display Font:** `Bricolage Grotesque`
**Body Font:** `Schibsted Grotesk`
**Label/Mono Font:** `JetBrains Mono` (`tabular-nums`, also used for the 26px Gradient ASCII canvas grid)

### Hierarchy
- **Display** (`800`, `clamp(1.75rem, 1.15rem + 2.5vw, 3.9rem)`, `1.06` line-height): Full-screen Hero identity headline.
- **Headline** (`800`, `2.25rem`, `1.12` line-height): Section titles.
- **Title** (`700`, `1.25rem`, `1.25` line-height): Summarized project card titles and skill category headings.
- **Body** (`400`, `1rem`, `1.6` line-height, `65ch` max measure): Concise 1–2 line project summaries.
- **Label** (`600`, `0.75rem`, `1.4` line-height): Tech stack pills and architecture node labels.

## Layout

- **Full-Viewport Hero (`min-h-[calc(100dvh-4.5rem)]`):** Vertically centered 7/5 split occupying the entire opening screen.
- **Summarized 3-Column Project Grid:** `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` with concise 2-bullet cards.
- **12-Column Blurry Skill Bento Grid:** `lg:grid-cols-12 lg:grid-flow-dense` (`7+5` top row, `4+4+4` bottom row).

## Elevation & Depth

### Shadow Vocabulary
- **Static Dark-Lime Glass** (`box-shadow: inset 0 1px 0 0 rgba(190, 242, 100, 0.18), 0 14px 32px -10px rgba(7, 15, 4, 0.52)`): Resting elevation for `.frosted-widget`.

## Shapes

- **Outer Frosted Widgets:** `24px` (`rounded-3xl`).
- **Navbar & Primary Buttons:** `16px` (`rounded-2xl`).
- **Skill & Stack Pills:** `12px` (`rounded-xl`) and `8px` (`rounded-lg`).

## Components

### Buttons
- **Shape:** `16px` rounded rectangles.
- **Primary:** Electric Lime (`#A3E635`) fill with `#0D1906` bold text and `:active` `scale(0.97)` feedback.

### Navigation
- **Simple Responsive Navbar with GSAP Section Travel:** Clicking any navbar link triggers a `0.78s` `power3.inOut` GSAP scroll-travel animation directly to the target section with a subtle heading arrival animation.

### Modals (CV Window & Project Details)
- **Scroll Isolation:** Locks `document.body.style.overflow = 'hidden'` and uses `overscroll-contain` + `overflow-y-auto` so wheel and touch scrolling operate exclusively inside the opened modal window.

## Do's and Don'ts

### Do:
- **Do** keep cards static, glassy (`rgba(20, 38, 11, 0.56)`), and blurry (`backdrop-filter: blur(10px)`) so the Dark Lime Gradient ASCII background remains visible through them at 60fps.
- **Do** pause Gradient ASCII canvas redraws during active wheel/touch scroll so 100% of browser resources serve smooth native scrolling.
- **Do** use GSAP for one-shot component loading reveals (`once: true`) and navbar-to-section travel animations.

### Don't:
- **Don't** attach `onPointerMove` 3D tilt or radial-gradient listeners to project or skill cards.
- **Don't** use pure black (`#000000`) for the background; preserve the saturated Dark Lime (`#14260B`) ground.
