# BROADCAST / 16 — CRT Homepage

**Date:** 2026-12-02  
**Status:** Homepage shell implemented. Projects/detail pages still use the previous layout.

---

## 1. Concept

The homepage is a **fixed CRT device**, not a scrolling web page.

Inside the screen:

- A **3D ring of 16 portrait tape sleeves**, one per project.
- The active tape faces the viewer; neighbours recede and dim.
- The current project name/tagline live in a caption below the ring.
- Three in-screen views: **MONITOR**, **GUIDE**, **SCHEDULE**.
- A loader, a power LED, a B&W toggle, a channel-change transition, and CRT layers.

Everything is our own design: the TV bezel/glass is CSS, the tape sleeves are original, the fonts are open-source, and no assets/code from the reference sites are used.

## 2. What was learned from award-winning CRT sites

The reference study (Arc Marumo, Carter Ogunsola, etc.) showed that the quality comes from the **shell**, not from adding glow to a normal page:

1. The site is a fixed device (`position: fixed; inset: 0; overflow: hidden`), not a scroll page.
2. The composition is scaled from a fixed artboard so it holds at every viewport.
3. Typography is a deliberate trio: pixel/bit display, serif display, mono UI.
4. Work is presented as **physical media** (portrait sleeves), not landscape thumbnails.
5. A single 3D carousel is the centre of the experience.
6. CRT texture is layered: scanlines, RGB subpixel stripes, rolling bar, grain, vignette, glass reflection.
7. Details carry the premium feel: loader, B&W toggle, channel-change static, glitch hover, timecode.

Our implementation uses those structural lessons with original assets, copy, palette, type and layout.

## 3. Visual system

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#050505` | Outside the TV |
| `--color-screen` | `#0c0b0a` | Screen |
| `--color-ink` | `#f2eadf` | Cream text |
| `--color-ink-2` | `#c4bbae` | Secondary |
| `--color-ink-3` | `#8c8479` | Metadata |
| `--color-accent` | `#ff3b30` | Signal red / active |
| `--color-line` | `rgba(242,234,223,0.16)` | Rules |

Typography:

- **Silkscreen** — logo, counters, pixel labels
- **Instrument Serif** — project titles, tape titles, captions
- **JetBrains Mono** — all UI, timecode, metadata
- Chinese falls back to the system CJK stack

## 4. Structure

### 4.1 TV shell

- `.tv-root` fixed, black.
- `.tv-body` metallic bezel with inset highlights; centered monitor with a control chin.
- `.tv-screen` screen with `container-type: size`.
- `.tv-glass` diagonal reflection + inset shadow over the screen.
- `.tv-chin` control strip: `JAMIE / BROADCAST MONITOR / CRT-16`, `TALLY` lamp, `CH 01`, two knobs, `BRIGHT / CONTRAST`, speaker grille, power button.
- `.tv-rack-left/right` rack ears with screws.
- `.tv-led` red power dot.
- `.bc-crt` overlay: RGB stripes, scanlines, rolling bar, grain, vignette.

### 4.2 Artboard

`.bc-artboard` scales from a **1600×1000** design surface:

```css
--u: min(100cqw / 1600, 100cqh / 1000);
```

All chrome positions/sizes are `calc(N * var(--u))`. The artboard is centered; the screen keeps its physical frame.

### 4.3 Chrome

- Header: pixel logo `JAMIE.` centred, `BROADCAST 16 / 2026` rule, nav left (`MONITOR / GUIDE / SCHEDULE`), `CONTACT` + `ON AIR` right.
- Footer: local clock + Guangzhou, `B&W [OFF]`, `SOURCE: JAMIE`, Email / GitHub.
- Caption: active project name (Instrument Serif), tagline, channel/stack, `OPEN TAPE ↗`.

### 4.4 Tape ring

- 16 portrait tapes arranged on a 3D ring: `rotateY(i * 22.5deg) translateZ(900u)`.
- Tape size: **400×600u**; the active tape is **325×487px at 1440×900**.
- Ring rotated by `-activeIndex * 22.5deg`; active at the front.
- Active tape is sharp and red-bordered; neighbours grayscale/dim.
- Tape sleeve: red spine, `JAMIE / TAPE` top strip, a 300u screenshot window, serif project title, channel/status, barcode, `PLAY/STBY`.
- Drag or arrow keys to rotate; clicking a side tape centres it; clicking the active tape opens the project.
- 3D is CSS only: no Three.js/WebGL.

### 4.5 Views

- **MONITOR** — ring + caption.
- **GUIDE** — five channel rows; clicking tunes the ring to that channel and returns to MONITOR.
- **SCHEDULE** — 16-row programme table in two columns; clicking tunes to the feed.
- **CONTACT** — existing NameCard dialog, restyled with the cream/red tokens.

### 4.6 Motion/details

- Loader: 0–100 ticks, pixel label, fades out.
- Channel switch: static/blue-band overlay on view changes.
- Glitch hover on nav/logo/links: chromatic shift + skew + clip.
- B&W toggle: grayscale/contrast filter on the artboard; red LED/glass remain.
- CRT flicker/roll/grain; paused for `prefers-reduced-motion`.

## 5. Responsive behaviour

- Desktop: fixed TV, 1600×1000 artboard, 3D tape ring.
- ≤900px: TV screen becomes a scrollable artboard column. Header, single active tape, caption, mobile prev/next controls, footer; side tapes are hidden. The TV frame/glass/CRT layers remain.
- Touch: swiping the deck rotates tapes; vertical scroll stays inside the artboard.

## 6. Files

- `src/components/broadcast/TvShell.tsx`
- `src/components/broadcast/BroadcastChrome.tsx`
- `src/components/broadcast/TapeCarousel.tsx`
- `src/components/broadcast/TapeSleeve.tsx`
- `src/components/broadcast/MonitorView.tsx`
- `src/components/broadcast/GuideView.tsx`
- `src/components/broadcast/ScheduleView.tsx`
- `src/components/broadcast/BroadcastLoader.tsx`
- `src/components/broadcast/ChannelSwitch.tsx`
- `src/components/broadcast/BroadcastClock.tsx`
- `src/styles/broadcast.css`
- `src/styles/tokens.css`
- `src/pages/HomePage.tsx`
- `src/layouts/RootLayout.tsx` (global chrome is bypassed on `/`)

## 7. Verification

- `npm run build` and `npm run lint` pass.
- 1440×900: screen 1371×812, artboard 1299×812, active tape 325×487; page scroll height = viewport height (fixed).
- 375×812: TV screen 359×745, active tape 269×403, header/tape/caption/footer ordered and fit; artboard scrolls internally; no horizontal overflow.
- All 16 tape images load; no failed requests.
- Arrow keys, drag, tape selection, Guide/Schedule switch, B&W toggle, contact dialog/Esc all tested with headless Chrome.
- No console errors.

## 8. Next

1. Rebuild `/projects` and `/projects/:id` inside the same CRT language.
2. Remove the old editorial homepage components and legacy tokens.
3. Add focus trap/complete dialog keyboard behavior.
4. Add real image preloading for the tape covers if needed.
