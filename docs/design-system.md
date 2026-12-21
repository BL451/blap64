# blap64 Design System

The visual and interaction rules for blap64.com. Read this before building or changing any UI. When you add a new pattern, or change one listed here, update this file in the same commit.

Shared CSS lives in `src/css/style.css`. Design tokens are at the top (`:root`), and shared primitives (`.x-btn`, `.hud-frame`, `.hud-corners`) are at the bottom.

---

## 1. Principles

1. **HUD, not chrome.** The site reads as a technical heads-up display: thin lines, corner brackets, dotted display type, small status labels, dark ground. No gradients for decoration, no rounded corners, no drop shadows, no glassy blur except where it already exists.
2. **Dark and quiet, with one accent at a time.** Content sits on `#171717`. Blue is the default accent. A section may switch to its own accent (amber for Speaking), but never mix accents inside one component.
3. **Real text for content, canvas for play.**
   - Pages people read, search or copy from use HTML/Lit: Works, Workshops, Speaking, About, the Reel's text, and all detail cards.
   - p5.js is for pages that are genuinely visual or interactive (Home, the Interactive hub, Photo, Links, sketches) and for decorative backgrounds.
   - Don't hand-build text layout, scrolling or hit-testing on a canvas when HTML can do it.
4. **Consistency beats novelty.** Before inventing a button, card, frame or overlay, reuse one from this document.
5. **Mobile is a first-class layout, not a shrunk desktop.** Design both at the same time. Mobile gets direct touch, no hover-only information, close buttons in thumb reach, and native scrolling.
6. **Calm motion.** Things fade in quickly and out slowly. Nothing snaps except state you directly control (drag, scrub).

---

## 2. Choosing HTML or p5

| Use HTML (Lit) when… | Use p5 when… |
|---|---|
| The page is mostly text, lists, cards or forms | The interaction *is* the content (drag, physics, generative visuals) |
| People will want to select, copy, Cmd+F or share it | Text is a few labels on an animated scene |
| It needs accessibility (screen readers, keyboard) | It's a decorative background behind HTML |

HTML views are light-DOM Lit elements (`createRenderRoot() { return this; }`) so global CSS applies. Examples: `works-tree.js`, `work-card.js`, `workshop-detail.js`, `signal-wall.js`.

p5 sketches are registered in `src/views/elements/p5-element.js`. They must implement `cleanupSketch()` and check `window.contactPopupOpen` before handling input (see §11).

---

## 3. Colour

Use the tokens in `:root`. In new code, write `var(--c-…)`, not hex literals.

| Token | Value | Use |
|---|---|---|
| `--c-bg` | `#171717` | Page and panel background (`rgb(23,23,23)` in p5) |
| `--c-surface` | `#1b1b1b` | Cards sitting on the background |
| `--c-control` | `rgba(50,50,50,.85)` | Background of small controls such as the close button |
| `--c-text` | `#e6e6e6` | Default text and HUD strokes (`230` in p5) |
| `--c-text-strong` | `#fafafa` | Headings and lead paragraphs |
| `--c-text-dim` | `#9aa0a6` | Labels, metadata, secondary text |
| `--c-line` | `#2c2c2c` | Dividers, card borders, list rules |
| `--c-line-strong` | `rgba(230,230,230,.6)` | Frame brackets, emphasised outlines |
| `--c-accent` | `#4a90e2` | Default accent: links, active states, focus, primary buttons (`74,144,230` in p5) |
| `--c-accent-hover` | `#74a0e6` | Accent hover |
| `--c-amber` | `#faa000` | Speaking section accent, warnings ("LOADING FULL CLIP") |
| `--c-contact` / `--c-contact-hover` | `#d2691e` / `#f5be07` | Contact button and popup only |

**Section accents.** A view sets `--ws-accent` / `--accent` and its components read that variable. Workshops is blue and Speaking is amber. To add a section accent, define the variable on the view root. Don't recolour components one by one.

**Category colours** (pillars, workshop topics) live in the data files (`works-data.js` `pillars`, `teaching-data.js` `topics`) and are shown only as small square marks (`.pm`, `.ws-topic i`). They never become text or background colours for whole components.

**Opacity for hierarchy.** Dimmed or inactive states use opacity, not new greys:
- lens/hover dim `0.2`;
- soft hover dim `0.45`;
- locked items `0.35`;
- inactive filter `0.5`.

---

## 4. Typography

| Family | Role |
|---|---|
| **BPdotsSquareVF** | Display and UI: titles, headings, labels, buttons, chips, counters, breadcrumb, HUD readouts. Almost always UPPERCASE. |
| **ZxGamut** | Prose: descriptions, lead paragraphs, list items, metadata values. Sentence case. |

`FunnelDisplay` is loaded but unused. `CreatoDisplay` is used only by one legacy web sketch. Don't use either in new UI.

Scale (desktop / mobile, in px):

| Use | Size | Font | Notes |
|---|---|---|---|
| Page title | 28–40 / 18–30 | BPdots 800–900 | Framed section pages (Works, TouchDesigner Reel, Photo, Links, Web Experiences) use the centred HUD title, 28 / 18 px (§6) |
| Panel title | 30–36 / 22–26 | BPdots 800 | Detail cards |
| Section heading | 22–26 / 18–20 | BPdots 800 | With a 1 px accent underline rule (`.ws-sec-h`) |
| Item title | 17–19 / 15–17 | BPdots 800–900 | Cards, nodes, list items |
| Button / toggle | 15–16 / 13–15 | BPdots 600 | |
| Label / chip / meta | 12–13 / 11–12 | BPdots 600–700, `letter-spacing: .06–.08em` | Never below 11 px |
| Lead paragraph | 17–19 / 15–16 | ZxGamut 400 | `--c-text-strong`, max ~760 px wide |
| Body | 15–16 / 14–15 | ZxGamut 400, line-height 1.45–1.55 | |
| Small body | 13–14 | ZxGamut | Captions and past-session lines only |

Rules:
- Use `px` for type and spacing in HTML views, never `vmin`/`vw`, which shrink on wide, short windows and phones. The About page was converted in Dec 2026 (scoped `.about-container` sizes: name 36/26, section heading 24/19, body 16/14 at line-height 1.5); the global `h1`/`h2`/`h3` and `.main-paragraph` rules still use `vmin`, so always set explicit sizes (see §12).
- Labels go in BPdots caps. Anything someone reads as a sentence goes in ZxGamut.
- Counters use BPdots 600 at 16 px, e.g. `2 / 13`.
- **BPdots doesn't centre in a box on its own.** Its caps sit high in the line box, and `letter-spacing` adds a gap after the last letter, so equal padding leaves the text high and a little left. Wherever BPdots must look centred in a bordered or filled box (buttons, toggles, marks), add more top padding than bottom, and when there is letter spacing, more left than right:
  - Small button with `letter-spacing: .08em` at 11 px: `.rv-mute` uses `padding: 9px 9px 5px 11px` instead of `7px 10px`.
  - Square glyph mark: `.pm` uses `box-sizing: border-box; padding: 0.32em 0 0 0.13em`, in em so it scales with the font size.
  - Check it by measuring rather than by eye: screenshot the element at `deviceScaleFactor: 4`, find the text's ink box, and compare the space on each side (within about 0.5 CSS px is right). `.x-btn` avoids the problem by drawing its X with CSS lines instead of a glyph.

---

## 5. Layout and spacing

**Breakpoints**
- **Mobile: ≤ 768 px.** CSS uses `@media (max-width: 768px)`, and JS uses `widthCheck(w)` from `utils.js`, which returns true for `w <= 768`. Keep them in sync.
- **Wide: ≥ 1200 px.** Two-column layouts switch on here (the Works side column, the Workshops/Speaking columns).

**Full-viewport views.** Each page is a `position: fixed; inset: 0` root with its own scroll container(s). The page body never scrolls. Hide scrollbars (`scrollbar-width: none` plus the `::-webkit-scrollbar` rule).
- In two-column views, each column scrolls on its own. A column that fits on screen stays still.

**Corner chrome is always present.** The page must leave room for it:
- the breadcrumb sits bottom-left (20 px inset, 8 px on mobile);
- the contact `!` and links chain sit bottom-right;
- give scrolling content at least 90–120 px of bottom padding so the last item clears them.

**Widths and padding**
- Content max width: 1100 px for panels and cards, up to 1640 px for wide two-column pages.
- Page side padding is 48–60 px on desktop and 16 px on mobile. The screen frame inset is 40 px desktop and 10 px mobile (see §6, Screen frame).
- Section gap is 44–52 px. Gaps inside a component are 8–18 px.
- Grids use `repeat(auto-fill, minmax(260–300px, 1fr))`, and go to one column on mobile.
- No horizontal page scroll at 375 px, ever. Check `document.documentElement.scrollWidth <= innerWidth`.

---

## 6. HUD primitives

### Corner brackets
Brackets are the site's signature. Two forms, each with one meaning:

| Form | Meaning | How |
|---|---|---|
| **Four corners** | A *thing*: panel, node, frame, filter button | `.hud-frame` (2 px light border + 4 corners 18 px, 6 px outside); `.hud-corners` (corners only; add `.accent` for blue); nodes and lenses use the same gradient technique with an 8 px or 6 px length |
| **Two diagonal corners** (top-left + bottom-right) | The *active choice* in a toggle group | `.cv-toggle-button.active` (About CV/Resume, Workshops/Speaking) |

Brackets are drawn with background gradients or pseudo-elements, never images. A framed element must not have `overflow: hidden/auto` on the same box, or the outside corners get clipped. Put the scrolling inside a child (see `.wc-panel` > `.wc-content`). The same applies to a scrolling ancestor: a bracket that sits outside its element gets clipped at a scroll container's edge, so give the container an inner gutter offset by a matching negative margin (see `.ws-side`, `.ws-main`: `padding: 48px 8px 120px; margin: 0 -8px`).

### Screen frame, title and status
Framed section pages (Works, TouchDesigner Reel, Photo, Links, Web Experiences) share one spec in `src/views/elements/hud-frame.js`. Use it for any new framed page; don't hand-draw a frame.

- **Frame**: L corners, 1 px white at 0.4 alpha. Desktop: 40 px inset, 30 px arms, plus marks (`+`, 4 px arms) at 4 evenly spaced points along every edge, skipping any top mark under the title. Mobile: 10 px inset, 20 px arms, corners only.
  - HTML: `hudFrameLines(w, h, mobile, { titleWidth })` returns segments for an SVG (`.wt-hud`).
  - p5: `drawHudFrame(p, mobile, { titleWidth })`. Get the width from `hudTitleWidth(p, text, mobile)`, or from the HTML title's `offsetWidth`.
- **Title**: centred, BPdots 900 caps, white at 0.8 alpha, 28 px with its top at 20 px (mobile: 18 px at 5 px). A 1 px underline at 0.47 alpha runs 20 px past each end of the text, 8 px below it (6 px on mobile). HTML: `<header class="hud-head"><h1 class="hud-title">`. p5: `drawHudTitle(p, text, mobile)`.
- **Status readout** (desktop only): top-left inside the frame at (55, 53), BPdots 900 11/13 px, white at 0.24 alpha, three or four `KEY: VALUE` lines (`SYS: …`, `SOL: …`, then page-specific). p5: `drawHudStatus(p, lines)`. HTML: `.wt-status`.

### Buttons
| Component | Class | Look |
|---|---|---|
| Primary action | `.ws-btn` | BPdots 15 px, 1 px accent border, accent text, 12% accent fill; 28% on hover |
| Secondary action | `.ws-btn.wd-ghost` | Same shape, grey border, light text, no fill |
| Close | `.x-btn` | Square (`--x-size`, default 40 px), `--c-control` fill, 1 px light border, X drawn with two 2 px CSS lines (always centred); hover turns border and X accent. Never use a "×" text glyph |
| Arrow (prev/next) | `.wc-arrow` | 35 px square, `rgba(23,23,23,.78)` fill, 2 px light border, ◀ ▶; `:disabled` at 25% opacity |
| Scroll rail | `.wc-rail` | Rendered by the `GalleryRail` controller (`src/views/elements/gallery-rail.js`), used by the Works card and workshop detail galleries. For a horizontal strip on desktop: 28 px arrows either side of a track (1 px line with ticks every 40 px) and a thumb with 2 px accent ends and accent fill. Click or drag the track to seek. Shown only when the strip overflows; hidden on mobile, where swiping works |
| Scroll dial | `.reel-dial` | For a strip that drifts on its own (TD Reel): a thumbwheel seen edge-on, drawn on a canvas. 36 vertical 1 px ticks, tighter and brighter towards the centre, symmetrical, white at up to 0.7 alpha (brighter on hover or drag). Ticks move with the strip; dragging the dial scrolls it. Desktop only |
| Toggle | `.cv-toggle-button` | Bordered, BPdots 16 px; active = accent text + two-corner brackets |
| Format cell | `.ws-formats span` | Information, not a control: BPdots 700 15 px (13 mobile) caps, white text on `rgba(accent, .1)` fill, 3 px accent left edge, no border. Keep it visibly heavier than the chips that follow it |
| Filter chip | `.ws-chip` | BPdots 13 px caps, 1 px border, optional 8 px colour square; `.on` = accent border, white text; must set `aria-pressed` |
| Filter lens (Works) | `.wt-lens` | Four-corner brackets in the pillar colour when on |

All buttons are `<button>` or `<a>`, never clickable `<div>`s, except whole cards, which get `role="link" tabindex="0"` and Enter handling.

### Marks and chips
- **Pillar mark** (`pillarMark()` in `src/views/Works/pillar-mark.js`): a coloured square with a dark BPdots glyph. Use `aria-hidden="true"`, because the name is shown next to it.
- **Level dots**: `●●○` in the accent, with the empty dots at 25% opacity, plus `title="Level N of 3"`.
- **Labelled spec cells** (`.ws-spec`): bordered grid cells with a small dim BPdots label above a ZxGamut value.

### Section header
`.ws-sec-h`: heading on the left, small dim caps label on the right, and a 1 px accent rule underneath.

### Lists of history
Use a `<dl>` grid with the year in a fixed four-digit BPdots column (`.cv-grid--years dt` is `4.2ch`, so every section lines up); a span stacks its two years, latest on top, with a short connecting line (`<dt class="cv-span"><span>2016</span><span>2014</span></dt>`, with "NOW" for present) and the entry in ZxGamut, bold title first and the rest dimmed (`.ws-hist`, `.cv-grid--years`).

---

## 7. Overlays and dialogs

Every detail view (Works card, workshop detail, reel viewer and phone feed, lightboxes, contact popup) follows the same contract.

**Structure**
- A backdrop (`rgba(0,0,0,.82–.92)`) holds a panel. Desktop panels use `.hud-frame` and a top-right `.x-btn`. Exception: the Works card puts its `.x-btn` under the card, right-aligned with the prev/next row, so the gallery across the top stays symmetrical.
- On mobile, panels go full-screen with no frame. The close button moves to the bottom right (44 px or 35 px) next to any prev/next controls.
- Detail cards keep a **fixed size** on desktop (Works: `min(1100px,100%) × min(780px, 100vh-130px)`) so flipping between items doesn't jump. Long content scrolls inside.

**Behaviour**
- Fade 300 ms in (`reel-fade-in` keyframes) and out (add `.closing`, then remove the overlay after 300 ms).
- On open:
  - hide `#links-container` and `#contact-container`;
  - hide `#breadcrumb-container` on mobile only (remember that you hid it);
  - set `meta[name=theme-color]` to `#000000`.
- On close **and on disconnect/teardown**, restore all of these. Navigating away with an overlay open must never leave the chrome hidden or audio playing.
- Focus: put focus on the panel (`tabindex="-1"`, no outline) on open, trap Tab inside (`trapTab` in `src/views/elements/dialog-focus.js`), and return focus to the triggering item on close.
- Keys: Esc closes the innermost layer first (lightbox, then card); ←/→ step through items; ignore keys with modifiers, keys typed into inputs, and keys while the contact popup is open.
- Use `role="dialog" aria-modal="true"` with a labelled title.

**Lightboxes**
- Never build one by hand: use `<media-viewer>` (`src/views/elements/media-viewer.js`). It already does the contract above, plus swiping.
- Swipe rule, the same as the TD Reel feed: up/down moves to the next *thing*, left/right moves *within* a thing. A collection of separate photos is one group per photo; a gallery of one project is one group of items.
- Mobile: count at the top, close 44 px bottom right, no arrows. Desktop: ◀ count ▶ under the media (`.wc-nav`), close top right.

**Routing**
- Detail views have deep links (`#/interactive/works/:slug`, `#/workshops/:slug`). Opening pushes a history entry. Prev/next and lineage links use `navigate(path, { instant: true, replace: true })` so Back leaves the overlay in one step. Closing navigates back to the list.
- The router renders instantly (no page fade) when the new route uses the same view, so the list keeps its state under the overlay.

**Z-index scale**

| Layer | z-index |
|---|---|
| Page content | 1–5 |
| Overlays (cards, viewers) | 9000 |
| Lightbox (`<media-viewer>`), inside an overlay or not | 9500 |
| Corner chrome (breadcrumb, buttons) | 9998 |
| Contact popup | 99998–99999 |

---

## 8. Motion

| Thing | Timing |
|---|---|
| Hover in (colour, fill, brackets) | `--fade-in` 0.15 s |
| Hover out / dim | `--fade-out` 0.4 s |
| Overlays | `--overlay-fade` 0.3 s |
| Route change | 250 ms fade (router), skipped for same-view routes |
| Reel drift | 12–24 px/s per row; hover eases to a stop in ~400 ms |

- Respect `prefers-reduced-motion`: stop ambient movement and use native scrolling instead.
- p5 text uses the `TextWriter` scramble for titles and labels. HTML text doesn't scramble.

---

## 9. Media

- **Images:** WebP, optimised by the scripts in `src/assets/**` (see CLAUDE.md). Thumbnails are square crops. Use `loading="lazy"` in HTML.
- **Video:**
  - Silent, muted, `playsinline` previews may autoplay on every device.
  - Sound only after a user tap, inside a viewer, with a visible SOUND ON / SOUND OFF toggle (`.rv-mute`) whose choice carries across clips. If the browser refuses unmuted play, play muted and show SOUND OFF. On iOS, reuse one `<video>` element for sound-bearing playback: Safari unlocks sound per element, so a fresh element per clip gets refused.
  - Works gallery videos autoplay only on desktop (`isDesktopOnly()`). Mobile shows thumbnails and plays in the `<media-viewer>` with controls.
  - Gallery strips keep each item's own aspect ratio at a fixed row height (`object-fit: contain`, width auto). Give videos a `poster` so they have the right shape before they load. A vertical wheel over a horizontal strip scrolls it sideways until it reaches an end. A strip that doesn't fill its width is centred (auto margins on the first and last item, which never clip when it overflows).
  - Only videos in view play: use an IntersectionObserver or a capped selection (the reel caps at 10 desktop, 4 mobile).
  - Pause every video on teardown.
- **No photos:** leave the gallery out entirely rather than showing placeholder frames.
- **Credits:** a partner or collective credit sits under the description as `.wd-credit`: dim 14px text with a 2px accent rule on the left. Use it for "with support from…" lines, not a separate section.

---

## 10. Accessibility

- Real text, real buttons, real links.
- Toggles and filters set `aria-pressed` from the *selected* state, not the hover state.
- Decorative marks and glyphs get `aria-hidden="true"`. Icon-only buttons get an `aria-label`.
- Focus must be visible on keyboard focus (`:focus-visible` uses the accent).
- Keep text at 11 px or larger. Dim text uses `--c-text-dim` on `--c-bg`; don't go dimmer for anything someone needs to read.

---

## 11. p5 canvas conventions

- Use the shared UI classes in `src/utils.js`: `UICornerBoxButton`, `UIArcButton`, `UITriangleButton` (pass `rotation`, `-0.5π` = up, `0.5π` = down), `UIHexButton`, `UILinesButton`, `UIPlanetButton`, `UIWebButton`, and `TextWriter`.
- Stroke `230`, background `23`, accent `[74,144,230]`. "Coming soon" uses an amber label `[220,160,0]`.
- Use `getViewportSize()` and `widthCheck()`, and redo the layout in `windowResized`. Pages must also work in phone landscape (there is no rotate-to-portrait screen): if `widthCheck` alone would give a ≤ 500 px-tall window the desktop layout, add a short-landscape layout, as Home's `homeLayout` does, and keep it inside `safeAreaInsets()` (the notch or Dynamic Island covers a side edge in landscape, because the viewport uses `viewport-fit=cover`). Keep layout maths in a pure module with Node tests.
- Before handling input, check `window.contactPopupOpen` (and the legacy `window.helpPopupOpen`).
- Buttons fire on release, not press, and only for a tap: use `createTap` (`src/views/elements/tap.js`, 10 px slop, must release on the button it went down on), so a drag or attempted scroll never triggers one. On mobile, make tap zones cover the label as well as the shape, and at least 44 px across. A full-screen canvas menu (Home, the Interactive hub) adds `page-locked` to `<html>`, sets `touch-action: none` on its canvas, cancels `touchmove` on it with `blockTouchScroll` (`tap.js`), and undoes both in `cleanupSketch`. The `touchmove` part is what actually stops iOS Safari; the CSS alone did not. Without it iOS Safari bounces even a page with nothing to scroll, the canvas moves with the finger, and `createTap` sees a drag as a tap.
- Implement `p.cleanupSketch()`. Restore anything you changed on the document: theme colour, corner chrome, body styles.

---

## 12. Global CSS gotchas

The global stylesheet styles some elements broadly. Inside new components, reset what you don't want:
- **`a`** is `display:block; width:100%; font-weight:900; text-align:center` with yellow `:visited`. Scope a reset such as `.ws-page a { display:inline; width:auto; font:inherit; … }`.
- **`nav`** is `position: fixed; z-index: 9999`. Set `position: static` on any `<nav>` inside a component.
- **`h1`/`h2`/`h3`** have `vmin` sizes and margins. Set explicit sizes in components.
- **`p`**: always give paragraphs a font family explicitly (ZxGamut), or they fall back to the browser serif.

---

## 13. Checklist for a new page or view

1. Pick HTML or p5 (§2).
2. Use tokens (§3), the type scale (§4) and existing primitives (§6).
3. Overlays follow §7 exactly, including teardown.
4. Check at 1440 × 900, 1920 × 1080 and 375 × 667: no horizontal scroll, nothing behind the corner chrome.
5. Add the route in `src/app.js`, the meta in `src/router/Router.js`, the breadcrumb in `breadcrumb-nav.js`, a redirect page folder, and a sitemap entry (unless deliberately unindexed). Add the folder to `predeploy`.
6. Pure logic goes in a separate module with Node tests (`npm test`).
7. Update CLAUDE.md and, if you added or changed a pattern, this file.

---

## 14. Known inconsistencies (fix as you touch them)

- **Many hard-coded colours predate the tokens** (`#9aa0a6`, `#8f959b`, `#a5abb1` and `#7d838a` are all "dim text"). Move them to `--c-text-dim` when editing nearby code.
- **Global `vmin` type** remains on the breadcrumb (`.breadcrumb-nav`), the corner buttons (`.links-button`, `.contact-button`), the contact popup, and the unscoped `h1`/`h2`/`h3`/`.main-paragraph` defaults, so these shrink on wide, short windows. Convert them to `px` when you next touch them.
- **Contact popup** has its own colour family (orange) and a softer card style; it is intentionally distinct but predates the frame primitive.
- **Workshop topic colours** (`teaching-data.js`) and **Works pillar colours** (`works-data.js`) are separate palettes with different greens. Keep them separate unless the categories merge.
- **Bracket colour transitions** on nodes snap rather than fade, because the custom property isn't registered with `@property`.
