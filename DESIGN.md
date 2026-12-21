---
name: Bingo
description: A big-screen family bingo caller: glossy column balls on a bright party gradient, read from the sofa.
colors:
  column-b-sky: "#3cb4ff"
  column-b-deep: "#0b6aa8"
  column-i-coral: "#ff5c78"
  column-i-deep: "#b81d3e"
  column-n-pearl: "#f3efe8"
  column-n-deep: "#6b647a"
  column-g-green: "#3bd98a"
  column-g-deep: "#0f7f45"
  column-o-orange: "#ffab2e"
  column-o-deep: "#a85f00"
  general-violet: "#5b2bd6"
  general-orchid: "#9a35c9"
  general-pink: "#ff4f8b"
  general-solid: "#7c30cf"
  general-ink: "#26135c"
  general-edge: "#3b1796"
  general-idle: "#ffd23f"
  general-idle-deep: "#c98f00"
  nye-midnight: "#0a0f36"
  nye-indigo: "#241460"
  nye-plum: "#48196b"
  nye-solid: "#1d1452"
  nye-ink: "#1a1446"
  nye-accent: "#2c1870"
  nye-gold: "#f6c94c"
  nye-gold-deep: "#a8790f"
  nye-edge: "#b8891c"
  christmas-pine: "#0a4430"
  christmas-spruce: "#13694a"
  christmas-fir: "#0c5036"
  christmas-solid: "#0f5a3d"
  christmas-ink: "#0f3a28"
  christmas-cranberry: "#c41f3a"
  christmas-edge: "#7d1024"
  christmas-idle-deep: "#a3142f"
  paper-white: "#ffffff"
  sheet-ink: "#1d1433"
  sheet-muted: "#5d5374"
  sheet-hint: "#6d6484"
  sheet-tint: "#f1edf7"
  sheet-field: "#faf8fd"
  sheet-field-border: "#e2dcec"
  sheet-rule: "#eee9f4"
  seg-track: "#ebe6f2"
  switch-off: "#d9d2e5"
  danger: "#d92d4b"
  danger-edge: "#8f1027"
  warn: "#a3361a"
typography:
  call-number:
    fontFamily: "Fredoka, Baloo Bhaijaan 2, ui-rounded, SF Pro Rounded, system-ui, sans-serif"
    fontSize: "calc(var(--ball) * .36)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  call-letter:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "calc(var(--ball) * .18)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.02em"
  gathering:
    fontFamily: "Fredoka, Baloo Bhaijaan 2, sans-serif"
    fontSize: "calc(var(--u) * 2.9)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  draw-label:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "calc(var(--u) * 2.3)"
    fontWeight: 700
    lineHeight: 1
  board-number:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "calc(var(--u) * 2)"
    fontWeight: 500
    fontFeature: "tnum"
  board-letter:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "calc(var(--u) * 2.5)"
    fontWeight: 700
    lineHeight: 1
  label:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "max(14px, calc(var(--u) * 1.35))"
    fontWeight: 600
    lineHeight: 1
  caption:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "max(13px, calc(var(--u) * 1.3))"
    fontWeight: 500
  sheet-title:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "26px"
    fontWeight: 700
  sheet-body:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.35
  sheet-label:
    fontFamily: "Fredoka, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    letterSpacing: "0.02em"
  arabic:
    fontFamily: "Baloo Bhaijaan 2, Fredoka, sans-serif"
    fontWeight: 700
    lineHeight: 1.25
rounded:
  circle: "50%"
  pill: "999px"
  board: "calc(var(--u) * 2.6)"
  sheet: "28px"
  tile: "18px"
  field: "14px"
  swatch: "12px"
  seg-item: "10px"
spacing:
  app-y: "calc(var(--u) * 1.6)"
  app-x: "calc(var(--u) * 2.4)"
  row-gap: "calc(var(--u) * 1.4)"
  stage-gap: "calc(var(--u) * 3)"
  board-pad: "calc(var(--u) * 1.2)"
  chip-gap: "calc(var(--u) * 0.55)"
  controls-gap: "calc(var(--u) * 0.9)"
  button-gap: "calc(var(--u) * 0.7)"
  sheet-x: "28px"
  sheet-group: "26px"
  sheet-gap: "10px"
components:
  button-draw:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.general-violet}"
    typography: "{typography.draw-label}"
    rounded: "{rounded.pill}"
    padding: "0 calc(var(--u) * 3)"
    height: "calc(var(--u) * 6.2)"
    width: "calc(var(--u) * 24)"
  button-soft:
    backgroundColor: "rgba(255,255,255,.17)"
    textColor: "{colors.paper-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 max(14px, calc(var(--u) * 1.5))"
    height: "max(36px, calc(var(--u) * 3.8))"
  button-soft-hover:
    backgroundColor: "rgba(255,255,255,.28)"
  button-soft-disabled:
    backgroundColor: "rgba(255,255,255,.08)"
    textColor: "rgba(255,255,255,.5)"
  icon-button:
    backgroundColor: "rgba(255,255,255,.16)"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.circle}"
    size: "max(40px, calc(var(--u) * 4))"
  call-ball:
    backgroundColor: "{colors.general-idle}"
    textColor: "{colors.general-ink}"
    typography: "{typography.call-number}"
    rounded: "{rounded.circle}"
    size: "calc(var(--u) * 17)"
  recent-orb:
    textColor: "{colors.general-ink}"
    rounded: "{rounded.circle}"
    size: "calc(var(--u) * 6)"
  board:
    backgroundColor: "rgba(255,255,255,.13)"
    rounded: "{rounded.board}"
    padding: "{spacing.board-pad}"
  chip:
    backgroundColor: "rgba(46, 6, 92, .22)"
    textColor: "{colors.paper-white}"
    typography: "{typography.board-number}"
    rounded: "{rounded.circle}"
    size: "calc(var(--u) * 4.6)"
  chip-called:
    textColor: "{colors.general-ink}"
  sheet:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.sheet-ink}"
    rounded: "{rounded.sheet}"
    width: "min(600px, 94vw)"
  button-primary:
    backgroundColor: "{colors.general-violet}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-ghost:
    backgroundColor: "{colors.sheet-tint}"
    textColor: "{colors.sheet-ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  field:
    backgroundColor: "{colors.sheet-field}"
    textColor: "{colors.sheet-ink}"
    rounded: "{rounded.field}"
    padding: "0 14px"
    height: "48px"
  toast:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.general-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "max(10px, calc(var(--u) * 1)) max(18px, calc(var(--u) * 2))"
---

# Design System: Bingo

## Overview
**Creative North Star: "The Party Ball Machine"**

The caller is the bingo category played straight and at full craft: a glossy ball drops onto a bright party gradient, its board chip pops lit, and the whole room reads it from the sofa. Nothing in the genre is refused except its sloppiness. Tiny type, flat chips and dead buttons are the anti-references; Kahoot and Jackbox set the big-screen energy, Apple and Nintendo set the finish of every press and bounce.

The world is built from two colour systems that never trade jobs. Five column colours (B sky, I coral, N pearl, G green, O orange) live only on spheres: the call ball, the recent orbs, the called chips, the letter balls and the wordmark. Three themes (General, New Year's Eve, Christmas) own everything around them: the full-bleed gradient, the ink that numbers are set in, the accent and pressable edge of buttons, and the idle ball before the first draw. Swapping `data-theme` re-dresses the room without touching a single column colour.

The main screen is a television, not a web page: one viewport-derived unit sizes everything, nothing scrolls at 16:9, and every reading surface is kept clear of the ambient particles. The settings and restart dialogs are the one place the world turns light and compact, because only the caller reads them, at laptop distance.

**Key Characteristics:**
- Glossy spheres with a white number disc for every called number, coloured by column.
- Full-bleed themed gradient with a quiet particle sky (bubbles, gold confetti, snow) masked off the board and controls.
- Fredoka rounded type throughout, Baloo Bhaijaan 2 for Arabic, tabular figures for every number.
- White pill Draw button with a pressable bottom edge in the theme's edge colour.
- One spring moment, the draw; everything else eases out.
- Light white sheet dialogs for settings and confirmation.

## Colors
A saturated toy-box palette: five candy column colours that stay constant across themes, set against one of three deep or bright party gradients.

### Primary
- **Column Sky** (#3cb4ff, deep #0b6aa8): the B column, on its balls, orbs and called chips.
- **Column Coral** (#ff5c78, deep #b81d3e): the I column.
- **Column Pearl** (#f3efe8, deep #6b647a): the N column; a near-white sphere that always carries a grey ring around its disc.
- **Column Green** (#3bd98a, deep #0f7f45): the G column.
- **Column Orange** (#ffab2e, deep #a85f00): the O column.

Each deep variant is the shaded rim of the sphere gradient and the colour of the small letter on the ball's white disc.

### Secondary (themes)
- **General**: a 135deg gradient from Party Violet (#5b2bd6) through Orchid (#9a35c9) to Party Pink (#ff4f8b); ink #26135c, accent #5b2bd6, edge #3b1796, idle ball Sunny Yellow (#ffd23f).
- **New Year's Eve**: a 160deg gradient from Midnight (#0a0f36) through Indigo (#241460) to Plum (#48196b) under a gold glow; ink #1a1446, accent #2c1870, edge and idle ball in Champagne Gold (#b8891c, #f6c94c).
- **Christmas**: a 155deg gradient from Pine (#0a4430) through Spruce (#13694a) to Fir (#0c5036) under a mint glow; ink #0f3a28, accent Cranberry (#c41f3a), edge #7d1024, idle ball coral (#ff5c78).

Each theme also sets a translucent uncalled-chip fill (`--chip-bg`) tuned to its gradient and a solid fallback that doubles as the browser `theme-color`.

### Neutral
- **Paper White** (#ffffff): the ball disc, the Draw button, the toast, the sheet surface, the focus ring and all body text on the gradient.
- **White veils** (rgba 255,255,255 at .13 to .28): board tray, soft buttons, icon buttons; secondary text on the gradient sits at .93 opacity.
- **Sheet Ink** (#1d1433), **Sheet Muted** (#5d5374), **Sheet Hint** (#6d6484), **Sheet Tint** (#f1edf7), **Sheet Rule** (#eee9f4): the light dialog's ink and surfaces.
- **Danger** (#d92d4b, edge #8f1027): the restart confirmation only.

### Named Rules
**The Column Owns the Colour Rule.** B, I, N, G and O colours appear only on spheres (call ball, orbs, called chips, letter balls, wordmark) and celebration bursts; buttons, text, trays and backgrounds take theme colours or white, never a column colour.

**The Theme Swaps the Room Rule.** A theme may change the gradient, ink, accent, edge, idle ball and chip fill, and nothing else; column colours and component shapes are identical in every theme.

**The Pearl Edge Rule.** The N pearl sphere always draws a grey ring (rgba 107,100,122,.35) between its white disc and its white shell, so the disc never dissolves.

## Typography
**Display and Body Font:** Fredoka (self-hosted variable, 400 to 700) with Baloo Bhaijaan 2 (600 to 700) picked up by unicode-range for Arabic, falling back to ui-rounded and SF Pro Rounded. One soft rounded family for the whole room; Arabic gets a rounded partner of the same weight rather than a system fallback.

### Hierarchy
- **Call Number** (700, 0.36 of the ball diameter, line-height 0.9, -0.03em, tabular): the drawn number on the ball, the largest thing on screen.
- **Call Letter** (700, 0.18 of the ball diameter, +0.02em): the column letter above the number, in the column's deep colour.
- **Board Letter** (700, 2.5u): the letter balls that lead each board row and the wordmark.
- **Gathering** (700, 2.9u, line-height 1.08, -0.01em, balanced, two-line clamp): the night's name; switches to Baloo Bhaijaan 2 at line-height 1.25 when the text is right-to-left.
- **Draw Label** (700, 2.3u): the one primary action.
- **Board Number** (500, 2u, tabular; 700 once called): the 75 chips.
- **Label** (600, max 14px or 1.35u): soft buttons, called tally, recent-strip title.
- **Caption** (500, max 13px or 1.3u): ball caption and empty-state hints.
- **Sheet Title / Sheet Body / Sheet Label** (700 26px / 600 17px / 600 14px +0.02em): the dialogs, in fixed pixels because they are read at laptop distance.

### Named Rules
**The Sofa Distance Rule.** Caller-screen type scales with the unit `--u` and never drops below a 13px floor; numbers are always tabular so the board grid holds still.

**The One Family Rule.** Fredoka sets every Latin glyph and Baloo Bhaijaan 2 every Arabic one; no third face, no system display face.

## Layout
One unit drives the caller: `--u: min(1vw, 1.64vh)`, 1% of a 16:9 screen's width, clamped by height so the whole screen fits any landscape viewport without scrolling. The app is a three-row centred grid (header, stage, board) with 1.6u by 2.4u padding and 1.4u row gaps.

The stage is a three-column grid (`1fr auto 1fr`, 3u gap, 20u tall): gathering name and controls left, the 17u call ball centre, the recent strip right (four 6u orbs per row). The board is a 16-column by 5-row grid of 4.6u chips with 0.55u gaps: a letter ball then fifteen numbers per row.

Below an aspect ratio of 5/4 (portrait and phones) the unit becomes `min(1.6vw, 9px)`, the page scrolls, the stage stacks ball, host, recent in a single centred column, the Draw button becomes a 64px-tall pill up to 320px wide, the tally hides, and the board transposes to five B-I-N-G-O columns of 16 rows with chips up to 72px and 10px gaps.

### Named Rules
**The One Unit Rule.** Every caller-screen dimension is a multiple of `--u` (with pixel floors only for tap targets and minimum type); dialogs are the exception and use fixed pixels.

## Elevation & Depth
Depth is physical and toy-like: spheres are shaded from within, pressable buttons stand on a solid edge, and only the dialogs and toast cast a soft ambient shadow. Trays and chips sit flat as translucent veils.

### Shadow Vocabulary
- **Sphere shade** (`inset 0 calc(var(--u) * -1.2) calc(var(--u) * 2.2) rgba(0,0,0,.28), inset 0 calc(var(--u) * .5) calc(var(--u) * 1) rgba(255,255,255,.35)`): the call ball's inner volume; orbs and called chips use smaller versions of the same inset bottom shade.
- **Specular highlight** (radial white at 30% 22%, opaque to about 4% then fading by 22 to 26%): the gloss dot on every sphere, drawn as a pseudo-element.
- **Floor shadow** (a blurred ellipse under the ball, 0.72 of its width): grounds the ball and squashes with it during the drop.
- **Pressable edge** (`0 var(--lift) 0 var(--edge)`, lift 0.55u, plus `0 calc(var(--u) * 1.2) calc(var(--u) * 2.4) rgba(0,0,0,.22)`): the Draw button; sheet primary and danger use `0 4px 0` of their edge colour.
- **Sheet lift** (`0 30px 80px rgba(10, 4, 40, .45)`) over a blurred backdrop (`rgba(12, 6, 36, .55)`, 6px blur).
- **Toast lift** (`0 calc(var(--u) * .8) calc(var(--u) * 2.4) rgba(0,0,0,.25)`).

### Named Rules
**The Gloss Recipe Rule.** A sphere is always three layers: a radial body (column colour to about 50%, deep colour at 118 to 130%), an inset bottom shade, and a specular dot at 30% 22%. A flat-filled circle is a chip waiting to be called, never a called number.

**The Pressable Edge Rule.** A solid, unblurred bottom edge belongs only to pill buttons that commit an action (Draw, sheet primary, restart danger), and it compresses on press; trays, chips, tiles and cards never get one.

## Shapes
Everything that holds a number is a circle (50%): balls, orbs, chips, letter balls, icon buttons. Everything you press is a pill (999px). Containers are generously rounded rectangles: the board tray at 2.6u, sheets at 28px, theme tiles at 18px, fields and the segmented control at 14px, swatches at 12px. The only borders on the caller screen are the dashed empty slots of the recent strip; dialogs use 2px field and tile borders and 1px rules.

## Components

### Call Ball (signature)
The centrepiece: a 17u glossy sphere with a white disc inset 19%, letter above number in theme ink. Before the first draw it shows the theme's idle colour with a tracked "BINGO" and "?". During a draw it lifts out, tumbles through random numbers, drops with a squash-and-bounce, and its disc punches in.

### Recent Orbs
6u spheres with a 66% white disc, letter in the column deep colour over a tabular number. The newest flies in from the ball; the rest slide over with a FLIP transition. Unfilled positions are dashed circular slots.

### Board and Chips
A translucent white tray (alpha .13) holding round chips. Uncalled: theme `--chip-bg` veil, white weight-500 number. Called: full gloss sphere in the column colour, ink weight-700 number, so called state changes fill, gloss, weight and ink, never colour alone. Current: a white 0.3u outline plus a pulsing ring (1.8s, hidden under reduced motion). Each row is led by a letter ball.

### Buttons
- **Draw** (primary): white pill, theme accent label, pressable theme edge. Hover rises 0.15u and the edge grows; active sinks to the edge; disabled goes to 78% white with ink text.
- **Soft** (Undo, Restart): white veil pill (.17, .28 on hover, lift 1px; scale .96 on press), stroked icon plus label; disabled at .08 veil with 50% text.
- **Icon** (fullscreen, settings): 4u veil circle.
- **Sheet primary / ghost / danger**: 46px pills; primary in accent with a 4px edge, ghost in Sheet Tint, danger in #d92d4b with a #8f1027 edge.

### Card Checker Sheet
A wide light sheet (up to 980px) in two columns: card number, Check and the game tiles on the left; the checked card on the right, so the verdict is never below the fold on a TV. Game tiles show the shape as a 5×5 dot grid in the accent colour (a second example line at 45% for Diagonal). The card repeats the board's language: unlit numbers on white rounded squares, called numbers as glossy column balls, FREE in ink. A win rings the winning cells in a 3px accent outline and pops them in sequence (the draw's spring, reused for the one other moment of celebration); a near miss outlines the missing numbers with a dashed red ring. On screens narrower than 820px the columns stack and the sheet scrolls to the card after each check.

### Settings Sheet and Confirm Sheet
White 28px sheets with a sticky head and foot (1px Sheet Rule above the foot). Inside: three theme tiles (64px gradient swatch, 2px border, accent border and 3px accent halo when checked); 48px text fields (2px border, accent border on focus); 52 by 32px switches (accent when on). Focus inside sheets is a 3px accent outline.

### Toast
A white pill that rises from the bottom centre for status messages and slides away.

### Particle Sky
A full-screen canvas behind the app: drifting bubble rings for General, tumbling gold and pastel confetti for New Year's Eve, snow for Christmas, plus column-coloured bursts on celebrations. The board, controls, recent list and top actions are cut out of every frame with a soft-edged mask. Off when the user disables it or prefers reduced motion.

### Icons
A local SVG sprite drawn as strokes (2.2 width, round caps and joins) at 1.15em, inheriting text colour.

### Motion
Two easings: `--ease-out` (cubic-bezier(0.22, 1, 0.36, 1)) for every hover, press, sheet entry, toast and FLIP slide, and `--ease-spring` (cubic-bezier(0.34, 1.56, 0.64, 1)) reserved for the draw. The draw sequence: ball lifts out (260ms), tumbles through numbers with a decelerating cadence (about 1.15s), drops with a two-bounce squash (900ms), punches its disc in (520ms), flies an orb along an arc to its chip (480ms), and the chip pops (620ms spring, overshoot to 1.32). Undo reverses with an ease-out unpop; restart runs an ease-out wave across the board. Under `prefers-reduced-motion` every animation and transition collapses to 1ms, the JavaScript choreography is skipped, the current-chip ring is hidden and the particle sky stops.

**The One Spring Rule.** Overshoot belongs to the draw alone (ball drop, disc punch, chip pop, newest orb); hovers, sheets, toasts and every other transition ease out without bounce.

**The Clear Air Rule.** Ambient particles never cross a reading surface: the board, the controls, the recent strip and the header actions are masked out of the sky.

## Do's and Don'ts

### Do:
- **Do** put column colours only on spheres: the call ball, orbs, called chips, letter balls and the wordmark.
- **Do** build every sphere from the gloss recipe: radial body to the deep variant, inset bottom shade, specular dot at 30% 22%.
- **Do** size caller-screen elements in `--u` (`min(1vw, 1.64vh)`) and keep 16:9 free of scroll.
- **Do** set every number in Fredoka with tabular figures, and Arabic in Baloo Bhaijaan 2.
- **Do** mark a called chip with fill, gloss, ink colour and weight 700 together, never colour alone.
- **Do** keep the solid bottom edge for pill buttons that commit an action, and compress it on press.
- **Do** mask the particle sky off the board, controls, recent strip and header actions, and stop it under reduced motion.

### Don't:
- **Don't** use a column colour for buttons, text, trays or backgrounds.
- **Don't** let a theme change column colours, shapes or type; a theme changes the gradient, ink, accent, edge, idle ball and chip fill only.
- **Don't** use `--ease-spring` or any overshoot outside the draw sequence.
- **Don't** give the board tray, chips, theme tiles or sheets a hard offset shadow; that edge is a button affordance.
- **Don't** put a small tracked label or kicker above the gathering name or the ball; section labels such as "Last called" stay sentence case at caption size.
- **Don't** use emoji or font glyphs as icons; use the stroked SVG sprite.
- **Don't** drop caller-screen type below 13px or let the N pearl disc lose its grey ring.
