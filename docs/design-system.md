# Design System — Engineering Editorial

> **Superseded:** The current homepage direction is documented in `docs/broadcast-16.md`. This document is kept as design history.

**Date:** 2026-12-02  
**Status:** Phase 1.5 implemented (global shell + homepage + Gallery Light interaction)  
**Supersedes:** the visual direction in `docs/superpowers/specs/2026-06-08-portfolio-design.md` for all new pages.

---

## 1. Direction

The site is treated as an engineering publication about the work:

**cover → contents → features → proof → contact**

Hierarchy comes from typography, grid and rules, not from glows, gradients or 3D tilt. The old dark-terminal template is replaced with a warm near-black, print-inspired system.

## 2. Principles

1. **One accent.** Vermilion `#FF4D00` is the only atmospheric accent. It marks links, index numbers, active states and a few emphasized words.
2. **Category colors are data.** Blue / green / violet / orange / amber appear only as 6px dots, 1px rules and mono labels. They never become glows, borders or background washes.
3. **Lines, not cards.** Sections and rows are separated by one hairline token. No floating card containers on new pages.
4. **Type carries hierarchy.** Display, body and mono roles are fixed. No arbitrary 40/44/56/72 heading sizes.
5. **Light, not decoration.** The page is a dark room: a warm top light, a cursor-tracked 1200px light, 5% film grain and a soft vignette. Never a flat black canvas.
6. **Motion only on artwork.** Hero lines reveal through masks; selected-work images respond to the pointer with a 2° tilt, a soft sheen and a framed lift. Text, tables and navigation stay still. No tilt on cards, no page-wide glow on every element.
7. **Chinese first.** Chinese carries the narrative; English mono labels provide structure and texture.

## 3. Tokens

Defined in `src/styles/tokens.css`.

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#0d0b09` | Page background |
| `--color-surface` | `#161311` | Panels, modal |
| `--color-surface-2` | `#1c1815` | Image stages |
| `--color-line` | `rgba(244,239,230,0.11)` | Default rule / border |
| `--color-line-strong` | `rgba(244,239,230,0.20)` | Hover rule, scrollbar |
| `--color-ink` | `#f4efe6` | Primary text |
| `--color-ink-2` | `#b9b2a6` | Body text |
| `--color-ink-3` | `#8c8579` | Metadata (still > 5:1 on bg) |
| `--color-accent` | `#ff4d00` | Links, active, emphasis |
| `--color-cat-*` | muted spectrum | Category dots / labels only |

Legacy tokens (`void`, `border`, `text-primary`, `frontend`, etc.) remain temporarily because the projects and detail pages have not been rebuilt yet. Remove them with the legacy styles after phase 3.

## 4. Typography

| Role | Font | Size |
|---|---|---|
| Hero | Archivo + system CJK | `clamp(2.6rem, 8.5vw, 6rem)`, 0.98 line-height |
| Section | Archivo + system CJK | `clamp(2rem, 4vw, 3.5rem)` |
| Statement | Archivo + system CJK | `clamp(2.2rem, 5.2vw, 4.75rem)` |
| Body | Archivo + system CJK | 16–18px, 1.6–1.75 line-height |
| Micro / meta | JetBrains Mono | 10–11px, uppercase, 0.12–0.14em tracking |

Rules:

- Chinese body text never uses negative letter-spacing.
- Long-form measure stays around 65ch.
- Metadata is never smaller than 10px; body copy never smaller than 16px on mobile.
- Fonts are self-hosted in `public/fonts/`; no Google Fonts dependency.

## 5. Grid & spacing

- Container: max `1240px`, gutters `20px / 32px / 48px`.
- 12-column grid with 16–32px gaps.
- Section rhythm: `80px / 96px / 128px` vertical padding.
- Full-width rules separate sections; asymmetric column spans create the editorial rhythm.

## 6. Components

New primitives live in `src/components/ui/`:

`Container`, `Section`, `SectionHeader`, `Eyebrow`, `Rule`, `Badge`, `Metric`, `Figure`, `ProjectPlate`, `ArrowLink`

Motion primitives: `src/components/motion/Reveal.tsx`, `src/components/motion/LineReveal.tsx`

Layout: `src/components/layout/SiteHeader.tsx`, `SiteFooter.tsx`, `AmbientLight.tsx`

Home sections: `HeroSection`, `DisciplinesIndex`, `SelectedWorkSection`, `ProofSection`, `ClosingSection`

### Interaction rules

- **Ambient light:** one `pointermove` listener; the light element moves with `transform` and a 420ms trailing transition. Mouse only; disabled for touch and `prefers-reduced-motion`.
- **Project plate:** max 2.2° rotation, 200ms follow, 700ms spring-return; image scale 1.03; 16% white sheen follows the pointer; border shifts to 30% accent; plate lifts 6px. Only selected-work images.
- **Image grading:** `saturate(0.92) contrast(1.03) brightness(0.97)` at rest; full colour on hover. This blends screenshots into the warm room.
- **Grain:** 5% SVG noise at `z-1`, below content, `soft-light` blend.
- **No custom cursor, no magnetic buttons, no scroll parallax** in this phase.

Interaction rules:

- Hover: underline, border or 2–4px translation only.
- Images: `object-cover` by default; `object-contain` for square product shots.
- All clickable elements get `cursor-pointer` and a visible focus ring.
- No global `mousemove` listeners.

## 7. Content voice

- Chinese narrative, English mono labels.
- Numbers must match the project archive: 16 projects, 5 domains, 3 hand-built (WeatherReport, IoT Monitor, 数码相册).
- Avoid “AI magic”; describe workflow and delivery. The differentiator is speed plus hand-built depth.
- Section labels follow `01 / Cover`, `02 / Index`, `03 / Selected work`, `04 / Proof`, `05 / Contact`.

## 8. Page roles

- **Home** — cover, contents, selected work, proof, contact.
- **Projects** — editorial index by category (phase 2).
- **Detail** — long-form article with sticky metadata and figure captions (phase 3).

## 9. Open decisions

- Keep or remove the star map on the projects page (phase 2).
- Whether to add a Chinese serif display subset for stronger print character (optional; can be added without changing layout).
- Focus trap and full dialog keyboard behavior (phase 5).
