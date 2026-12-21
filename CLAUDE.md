# CLAUDE.md - Project Context & Developer Preferences

## Project Overview
**blap64** is the personal portfolio website of Benjamin Lappalainen, a Toronto-based creative technologist and interactive media artist. This is a custom-built Single Page Application showcasing interactive media installations, photography collections, and creative coding projects.

**Live Site**: https://blap64.com/ (blap64.xyz permanently redirects here)  
**Repository**: Custom SPA built from scratch (no frameworks like React/Vue)

## Technology Stack
- **Frontend**: Vanilla ES6+ JavaScript with custom SPA architecture
- **Graphics**: p5.js v2.0.3 for real-time interactive visuals
- **Components**: Lit v3.2.1 for secure HTML templating
- **Build**: Parcel v2.13.3 for bundling and dev server
- **Deployment**: GitHub Pages via gh-pages

## Architecture & Patterns

### Directory Structure
```
src/
├── app.js                 # Main application entry
├── utils.js              # Shared utilities, UI classes, animation system
├── router/               # Custom hash-based routing system
├── views/                # Page components with p5.js sketches
│   ├── Home/            # Interactive landing page
│   ├── CodeArt/         # Interactive hub (WORKS / TOUCHDESIGNER REEL)
│   ├── Photo/           # Photography collections (4 collections)
│   ├── Works/           # Interactive works lineage tree and project cards
│   ├── TDReel/          # TouchDesigner Reel (signal wall, viewer, feed)
│   ├── Workshops/       # Workshops and Speaking pages, workshop detail
│   ├── About/           # Biography, artist CV (cv-data.js) and technical resume
│   └── elements/        # Reusable UI components (gallery-rail, photo-strip, …)
├── media-host.js         # media.blap64.com base URL and hosted() helper
└── assets/              # Optimized media assets (photos, thumbnails, previews)
    ├── fonts/           # Variable fonts (BPdotsSquareVF, ZxGamut)
    ├── photos/          # Photo collections with import workflow
    ├── interactive/     # Works photos and thumbnails (videos are hosted)
    ├── reel/            # Reel previews, posters, stills, optimize_reel.py
    ├── workshops/       # Workshop photos
    └── talks/           # Speaking photos
scripts/                  # media-manifest/sync/check, cv-pdf.mjs, static-pages.mjs
media/                    # Upload staging for media.blap64.com (gitignored except manifest.json)
tests/                    # Node tests (npm test)
content-inbox/            # Drop zone for new content and notes (gitignored)
```

### Key Technical Patterns
- **Custom SPA Router**: Hash-based routing with parameter support (`#!/route`)
- **Social Media Redirects**: Static HTML redirect pages for Instagram-compatible URLs
- **p5.js Integration**: Custom `<p5-element>` web component for sketch embedding
- **Component System**: Custom UI classes (UICornerBoxButton, UIPlanetButton, etc.)
- **Animation Manager**: Time-based animation sequencing with easing
- **Mobile-First Design**: Responsive layouts with touch-friendly interactions
- **Both orientations**: there is no rotate-to-portrait screen; every page must work in phone landscape (about 568–844 × 320–390). HTML pages do so naturally. p5 pages that pick a layout from width alone get the desktop layout in a very short window, so give them a short-landscape mode: Home's `homeLayout` (`src/views/Home/home-layout.js`, Node-tested) switches to `compact` when height ≤ 500 and width > height (intro on the left, doors in a 2 × 2 grid on the right). The viewport uses `viewport-fit=cover`, so in landscape the notch or Dynamic Island covers the left or right edge: canvas layouts must stay inside `safeAreaInsets()` (`src/utils.js`, reads `env(safe-area-inset-*)`), as `homeLayout` does. The corner chrome (breadcrumb, contact and links buttons) uses `max(…, env(safe-area-inset-left/right))` for the same reason; other HTML pages don't pad for it yet

## Photo Collections System

### Current Collections (4 total)
1. **PORTRAIT** - "Subjects in controlled and natural environments"
2. **PERFORMANCE** - "Live events, concerts, and artistic performances" 
3. **ABERRANT** - "Experimental and conceptual photographic explorations" (renamed from SURREAL)
4. **ASTRO** - "Celestial objects and astronomical phenomena"

### Photo Workflow & Asset Management
- **Import System**: Place unoptimized images in `collection/import/` folders
- **Optimization Script**: `src/assets/photos/optimize_photos.py` 
  - Converts to WebP format (max 1920px, 85% quality)
  - Auto-numbers files (e.g., `portrait-01.webp`, `portrait-02.webp`)
  - Hero images become both `hero.webp` and first gallery item
  - Moves originals to `collection/originals/` folder
- **Code Integration**: Manually add new images to `photo-collections.js` imports

### Photo System Implementation Details
- **Hero Images**: Appear both as collection cards AND first gallery image (no duplicate assets)
- **Fade Animations**: 400ms fade-in for hero images and gallery when ready
- **Gallery Graphics**: Cached p5.Graphics for performance, regenerated on window resize
- **Lightbox**: the shared `<media-viewer>` (see Media viewer below), one photo per group, so on mobile you swipe up/down between photos like the TD Reel feed; on desktop ◀ ▶ and ←/→ (also ↑/↓) step through with wraparound. Gallery images open it with a plain `click`, which browsers don't fire after a scroll. The p5 sketch only draws the HUD, title and collection cards
- **Mobile Optimization**: Touch scrolling, no hover effects on mobile
- **Gallery Order**: Images in `photo-collections.js` arrays may appear out of numerical order (e.g., portrait17, portrait15, portrait21) - this is INTENTIONAL for custom curation. DO NOT reorder or "fix" this numbering.

## UI/UX Design Preferences

**Read `docs/design-system.md` before any UI work.** It is the source of truth for colours (tokens in `:root`), typography, brackets/frames, buttons (`.x-btn`, `.ws-btn`), overlays/dialogs, motion and accessibility. Update it in the same commit when you add or change a pattern.

### Visual Style
- **HUD Aesthetic**: Corner brackets, geometric shapes, technical UI elements
- **Typography**: Variable fonts (BPdotsSquareVF, ZxGamut)
- **Color Palette**: Dark theme (23,23,23 bg) with bright accents (74,144,230)
- **Animation**: Smooth fade transitions, easing functions, no instant changes

### Interaction Design
- **Desktop**: Hover effects with smooth fade animations (faster in, slower out)
- **Mobile**: No hover states, direct touch interactions, swipe navigation
- **Navigation**: Always provide clear back navigation, breadcrumb-style paths
- **Consistency**: Match styling across similar UI elements (arrows, counters, etc.)
- **Cursor Feedback**: Pointer cursor on all interactive elements (collection cards, gallery images, navigation arrows, UI buttons)

### Component Styling Standards
When creating navigation elements, match existing patterns:
- **Arrow buttons**: 35px size, (23,23,23,200) background, (230,alpha) stroke, weight 2
- **Text counters**: BPdotsSquareVF font, weight 600, size 16px
- **Spacing**: 80px spacing from center for navigation elements
- **Mobile responsive**: Adjust sizes but maintain proportions

## Developer Workflow Preferences

### Code Style & Patterns
- **No Comments**: Avoid adding code comments unless explicitly requested
- **Concise Responses**: Keep explanations brief, focus on implementation
- **Follow Existing Patterns**: Match established code conventions and styling
- **Performance First**: Use p5.Graphics caching, optimize for mobile
- **Security Conscious**: Use Lit templates for XSS protection

### File Management Practices  
- **Prefer Editing**: Always edit existing files rather than creating new ones
- **No Proactive Documentation**: Don't create README/docs unless requested
- **Maintain Structure**: Follow established directory organization
- **Asset Optimization**: Always optimize images/media for web deployment

### Development Approach
- **Incremental Changes**: Make small, focused modifications
- **Test Workflows**: Run scripts and verify functionality after changes
- **Cross-Platform**: Consider both desktop and mobile experiences
- **Progressive Enhancement**: Ensure graceful degradation

## Works Tree (Interactive)
- **Plain HTML, no canvas**: `works-tree.js` (light-DOM Lit element) renders the tree, lenses, hover preview and mobile list as real HTML. Connectors are an SVG layer in the same coordinates as the absolutely positioned nodes. Corner brackets are CSS gradients (`.wt-lens`, `.wt-node::before`). Text is selectable, findable and screen-reader readable

- **Route**: `#/interactive/works` (tree) and `#/interactive/works/:slug` (card). Legacy `#/interactive/live[/slug]` links are rewritten by `src/router/legacy-paths.js` using `history.replaceState`
- **Data**: `src/views/Works/works-data.js` holds `intro` (the blurb under the title), `pillars` and `works`. Each work has `hook`, `delivery` (`site-specific` | `portable` | `performance`), `pillars`, optional `parents` (`{ slug, kind: 'iteration' | 'hardware', label? }`), `specs` (`exhibited`, `tools`, `footprint`), and optional `unlisted` (reachable by URL only), `locked` (dim placeholder node with `teaser`), and `nudge`. Photos and video thumbnails are Parcel `url:` imports; videos are not in the repo or the bundle. Each video is `const x = hosted('works/<slug>/<file>.mp4')` (served from `media.blap64.com`), and every video needs a `thumbnails` entry keyed `[x]` (tests check both). To add one: encode it (see Video Loading Strategy), put it in `media/works/<slug>/` (gitignored except `media/manifest.json`), add the `hosted()` line and thumbnail, run `npm run media:sync` (uploads and rewrites the manifest), commit the manifest, then `npm run media:check`. Replacing a video: use a new filename, because the host caches for a year. After any change to `works-data.js`, run `npm run static:pages` and commit the regenerated `llms.txt` and `interactive/works/index.html` (see Social Media Redirect System → Generated regions)
- **Layout**: computed from lineage in `lineage-layout.js` (column = longest parent chain). Rows: lineages first, then standalone works, each newest first (compared by the group's years, newest down; ties keep file order). Card prev/next follows the same order, so the order of `works` in the data file only breaks ties. Desktop flows left to right; mobile is a vertical list where each lineage family is grouped on a left spine, children are indented, and each child spells out its lineage ("← EVOLVED FROM …"). Placement maths lives in `tree-view-layout.js` (`placeDesktop`, `mobileList`, `lineageLines`, Node-tested); all scrolling is native. On desktop each lineage sizes its own columns to fit its titles and its year/delivery line plus pillar marks (marks sit on that second line), tightening its gaps (64 → 32 px) before shrinking nodes; all roots share one left edge
- **Pillar lenses**: toggles that dim everything outside the chosen pillar, plus an ALL toggle that clears the filter. At 1200px and wider, the intro blurb and the lenses sit in a column on the right and the tree is centred in the space to its left; below that they stack above the tree
- **Project card**: `work-card.js` is an HTML overlay (gallery, lightbox, spec panel, prev/next in lineage order: each root, then down its descendants), styled to match the workshop detail. Gallery items keep their own aspect ratio at a fixed row height (video posters come from `thumbnails`). On desktop a vertical wheel scrolls the gallery sideways, and a rail under it (◀ track ▶, draggable thumb) appears when it overflows. That behaviour is the shared `GalleryRail` controller (`src/views/elements/gallery-rail.js`), also used by the workshop detail gallery. The card's close button sits under the card, right-aligned with the prev/next row, so the gallery stays symmetrical. Gallery items open the shared `<media-viewer>` (one group: swipe left/right on mobile, ◀ ▶ and ←/→ on desktop). Left/Right arrow keys switch cards when the viewer is closed; Escape closes the viewer, then the card. Videos autoplay muted on desktop only; mobile shows thumbnails and plays in the viewer with controls. The route re-renders `<works-tree .project=…>` and Lit keeps the element, so lens and scroll state survive opening and closing a card
- **Tests**: `npm test` runs the Node tests for layout, placement, graph queries, validation, legacy paths, and whether the generated static pages are up to date
- **Hub**: WORKS (top, triangle pointing up) and TOUCHDESIGNER REEL (bottom, triangle pointing down). On mobile the layout is larger (`hubLayout` in `src/views/CodeArt/hub-layout.js`) and each button's tap zone covers its triangle and label. A button fires on release, only when the pointer stayed within 10 px of where it went down and is still on that button (`createTap` in `src/views/elements/tap.js`, also used by Home's four doors), so a drag never navigates. Home locks the page the same way. Both also cancel `touchmove` on their canvas (`blockTouchScroll` in `tap.js`, removed in `cleanupSketch`): iOS Safari ignores `touch-action: none` and the CSS lock often enough to bounce the page under the finger, the canvas moves with it, and a drag reads as a tap. The hub locks the page (`page-locked`, canvas `touch-action: none`) and unlocks it in `cleanupSketch`. WORKSHOPS moved to top level at `#/workshops` (homepage hexagon door; `#/interactive/workshops` is rewritten there by `legacy-paths.js`). Web Experiences is off the hub and sitemap but `#/interactive/web` still works for old links

## Workshops & Speaking

- **Routes**: `#/workshops` (workshops view) and `#/workshops/speaking` (speaking view, amber accent), switched with About-style toggle buttons. Homepage hexagon door leads here (third button; ABOUT is last)
- **Layout**: each view returns `{ intro, aside, main }`. At 1200 px and wider the page is two columns that scroll independently (`.ws-side` holds intro and aside, `.ws-main` the rest; the page itself doesn't scroll); below that `.ws-side` is `display: contents` and the page stacks intro, main, aside in one scroll
- **Data**: `src/views/Workshops/teaching-data.js` holds `topics`, `workshops` (the hireable catalogue), `sessions`, `history`, and `talks` (`topics`, `formats`, `history`). Helpers in `teaching.js`; `npm test` validates the real data (slugs, topics, levels, session dates and links)
- **Adding a session**: add an entry to `sessions` with `workshop` (a catalogue slug), `date` (`YYYY-MM-DD`), `time`, `venue` or `online: true`, `price`, `seats`, and an `https` `register` link (a Stripe Payment Link or similar). Past sessions drop off automatically. Any change to `teaching-data.js` (workshops, `pastSessions`, `talks`) also needs `npm run static:pages`, which rewrites `llms.txt`, `workshops/index.html` and `workshops/speaking/index.html`. Upcoming `sessions` are deliberately left out of the generated files, since they expire by date; those pages link to Links → Learn → Workshops instead
- **Workshop detail**: clicking a card (anywhere except INQUIRE) opens `#/workshops/:slug`, an HTML overlay (`workshop-detail.js`) over the Workshops page with gallery (opens the shared `<media-viewer>`), description, outcomes, outline, formats, level, group, audience, prerequisites, what to bring, what the host provides and PAST SESSIONS, plus INQUIRE and BOOK A CALL. Past runs are `pastSessions: [{ when, where, with?, note? }]`, newest first; the detail lists each as `when · where (note) · with org` (`pastLine`), and the card shows `Run once · …` / `Run N times · latest …` (`pastSummary`). Say who it was run *with* (soft_launch, UKAI Projects), never "taught at" an organisation. ←/→ step through the catalogue, Esc closes. Every detail field is optional, and sections appear only when filled. An optional `credit` string (e.g. "Presented with support from UKAI Projects…") shows as a dim line under the description. Images are `{ photo, alt, caption }`, where `photo` is a key in `workshop-media.js` (Parcel `url:` imports of `src/assets/workshops/<slug>/*.webp`, kept separate so Node tests can load the data). The gallery shares the Works card's behaviour (native aspect ratios at a fixed row height, centred when it doesn't fill the width, wheel scrolls sideways, rail via `GalleryRail` in `src/views/elements/gallery-rail.js`) and is left out entirely when a workshop has no photos; there are no placeholder images. `speaking` is a reserved slug. No per-workshop redirect pages; meta reuses the Workshops entry with the workshop title
- **Photos**: all six workshops have real detail text. TouchDesigner 101, Views from the Machine and Internet Canvas have photos; the other three show no gallery until they get some. Reactive Space was renamed TouchDesigner 101 and is folded into it
- **Speaking photos**: `talks.photos` (`{ photo, alt, caption }`, keys into `talk-media.js`, images in `src/assets/talks/`) render as an IN THE ROOM strip on the Speaking page via `<photo-strip>` (`src/views/elements/photo-strip.js`): the workshop gallery look (`.wd-gallery`, `GalleryRail`) plus the shared `<media-viewer>`. Reuse it for any other standalone photo strip
- **Media viewer**: every lightbox is `<media-viewer>` (`src/views/elements/media-viewer.js`, light DOM). Give it `.groups` (`[{ items: [{ src, alt?, caption?, video?, poster? }] }]`) and a `label`, and call `show(group, item)`. It follows the TD Reel feed's rule: swipe up/down between groups, left/right between items in a group (gesture maths and thresholds in `src/views/elements/swipe.js`, shared with the reel feed and Node-tested). Photo collections are one group per photo (vertical); Works, workshop and speaking galleries are one group of items (horizontal). Touch drags only, never the mouse. Desktop shows ◀ count ▶, with ←/→ (falling back to the next group when a group has one item) and ↑/↓ for groups. It hides the corner buttons, the mobile breadcrumb and sets the theme colour, restoring only what it changed and only if nothing else has changed it since, so it nests inside the Works card and workshop detail. It handles keys in a capture-phase listener and stops them, so the card underneath doesn't also react. Hosts call `dismiss()` (no fade) when their content changes under it
- **Links page**: Links → Learn → Workshops is generated from the same data (upcoming sessions, then an ALL WORKSHOPS link)
- **Later**: built-in registration (Stripe + Cloudflare Workers + Resend) is planned in `docs/superpowers/specs/2026-11-27-workshop-registration-plan.md`

## TouchDesigner Reel (Signal Wall)

- **Route**: `#/interactive/td-reel` (titled TOUCHDESIGNER REEL). Router meta sets `robots: noindex, nofollow`; it is left out of the sitemap on purpose
- **Wall**: `src/views/TDReel/signal-wall.js` is a light-DOM Lit element. Four rows drift at `[16, -24, 12, -20]` px/s; hover stops a row, drag scrubs it. A mouse wheel or trackpad swipe over a row pushes that row (with momentum, `WHEEL_GAIN`); over empty space it pushes every row, alternating direction from the bottom up (the bottom row follows the gesture, the row above goes the other way, and so on). On desktop a dial (`.reel-dial`, a canvas 22 px below the rows; tick layout from `dialTicks()` in `reel-logic.js`, tighter and brighter towards the centre) turns with the rows; dragging it turns all rows together with the same alternation (its ticks follow the bottom row, so they move with the pointer), and hovering it pauses them. No dial on mobile, where swiping is natural The rows are centred vertically. The page itself never scrolls: while the wall is mounted it adds `page-locked` to `<html>` (html/body `overflow: hidden`, body `position: fixed`, no overscroll) and removes it on teardown, and rows use `touch-action: none` (reduced-motion rows `pan-x`), so vertical swipes can't bounce the page or collapse the mobile address bar. Tags stay in the data but are not shown or filterable for now. Only visible tiles play, capped at 10 (desktop) / 4 (mobile). Reduced motion turns rows into native horizontal scrollers. Desktop clicks open a viewer (details / clip / up next; arrow keys move between cards, Esc closes; a strip under the frame holds ◀ dots ▶ for multi-item cards and a SOUND ON/OFF toggle for video items); mobile opens a vertical feed (drag up/down between cards, left/right within a card's items; dots and the sound toggle sit at the top, close bottom right). The sound choice (`muted` state) carries across clips; if the browser blocks autoplay with sound, the clip plays muted and the toggle shows SOUND OFF. A tile for a multi-item card shows a `1/N` count. Overlays hide the corner buttons and restore them on close and on teardown
- **Data**: `reel-data.js` holds `mediaBase`, `tags` and `clips` (newest first). A card is either a single video with `preview`/`poster`/`full` (the placeholder form) or has `items`, a list of `{ video: key, full: 'file.mp4' }` and `{ image: key }` in any mix; the first item is the tile cover and `aspect` applies to the whole card. Keys point into `reel-media.js`: videos `{ preview, poster }`, stills `{ poster, image }`. `itemsOf()` in `reel-logic.js` normalises both forms. `reel-media.js` maps keys to Parcel `url:` imports (kept separate so Node tests can load the data). Logic is in `reel-logic.js`; `npm test` validates the real data
- **Adding clips**: drop videos or images (.jpg .png .tif .webp .heic) in `src/assets/reel/import/`; a loose file becomes one card, and a subfolder becomes one card whose items are its files in filename order (keys `<folder>-1`, `<folder>-2`, …). Run `python3 src/assets/reel/optimize_reel.py`. Videos get `previews/` (≤5 s, silent, ~360–640 px) and `posters/` (WebP) in the repo and an SDR bt709 full clip in `media/reel/`; stills are converted to sRGB and get `posters/` plus `images/` (WebP, ≤1920 px) in the repo. Originals move to `originals/` (gitignored). It prints the lines to paste into `reel-media.js` and `reel-data.js`. Fill in title, date, description, tags and Instagram link, then `npm run media:sync`, commit `media/manifest.json`, and `npm run media:check`
- **Full clips**: served from `mediaBase + full` (`https://media.blap64.com/reel/<file>`). The optimiser names them `<key>-<8-char sha256>.mp4`, so a re-encode gets a new URL and the 1-year cache never serves a stale copy; it caps them at 8 Mbps (`-maxrate 8M -bufsize 16M`) with a keyframe every 2 s (`-g 60`), because uncapped crf 23 on noisy TouchDesigner footage reached ~13.5 Mbps and stalled on phones. When the full clip starts, the viewer swaps to it without seeking (both start from 0 together); seeking a half-downloaded clip on iOS Safari left the clock running with no frames drawn until it looped. Full clips play in one persistent `<video>` (`this.fullEl`), moved into each clip's frame and given a new `src`, because iOS Safari unlocks sound per element: a fresh element per clip, unmuted outside a tap, got blocked and flipped the toggle to SOUND OFF. Previews have no audio and always play muted; the full clip starts with the user's sound choice straight away instead of being unmuted at the swap With `mediaBase` empty the viewer plays the preview. If a full clip isn't playing within 3 s the preview keeps playing with a LOADING FULL CLIP label
- **Media host (Cloudflare R2)**: bucket `blap64-media` served only on the custom domain `media.blap64.com` (r2.dev URL off). Range requests, a 1-year Cache Rule, a bucket CORS policy allowing blap64.com (blap64.xyz now permanently redirects to blap64.com), and a WAF hotlink rule that blocks any non-empty Referer other than blap64.com, localhost or your tailnet's `ts.net` name. To test on a phone, open the dev server by its Tailscale MagicDNS name, not its `100.x` IP (that gets 403). Mobile shows thumbnails and plays in the lightbox on tap; that is intended. Chosen over a tunnel to blapmini because Cloudflare's CDN terms restrict serving video from your own origin. Uploads go through `rclone` (remote `r2`); credentials never go in the repo. Setup and migration plan: `docs/superpowers/plans/2026-12-01-media-host-videos.md`
- **Optimiser details**: stills follow macOS's orientation (`sips -g orientation`), not XMP-only tags, so they come out the way Finder shows them; videos get `setparams` bt709 frame metadata as well as the `h264_metadata` filter, because sources tagged sRGB (`iec61966-2-1`, common for TouchDesigner exports) otherwise keep that tag in the container and `media:sync` refuses them
- **Testing note**: Playwright's bundled Chromium can't decode H.264; check real playback in a normal browser

## Build & Deployment

### Development Commands
```bash
npm run dev            # Start development server (port 4321)
npm test               # Node tests (data validation, layout maths, CV, media manifest, generated pages up to date)
npm run cv:pdf         # Preview the artist CV PDF in dist/cv/ (deploys generate it automatically)
npm run static:pages   # Regenerate llms.txt and the data-driven parts of the static pages (deploys run it too; --check only reports)
npm run media:sync     # Rebuild media/manifest.json (refuses non-SDR video) and upload media/ to R2
npm run media:check    # HEAD-check every hosted file on media.blap64.com
npm run deploy         # Build (incl. the dated CV PDF) and deploy to GitHub Pages
```
Stop the dev server before `npm run deploy`: both write to `dist/`, and the build starts by deleting it. If the dev server shows odd or stale pages, stop it, delete `.parcel-cache` and start it again. Playwright is pinned to exactly 1.49.1 so it matches the Chromium already installed for it (used for the CV PDF and for browser checks)

### Adding TouchDesigner Reel content
```bash
python3 src/assets/reel/optimize_reel.py   # videos and stills from src/assets/reel/import/
```

### Asset Optimization Workflow
```bash
cd src/assets/photos
python3 optimize_photos.py  # Process new images from import folders
```

### Key Files to Watch
- `/src/views/Photo/photo-collections.js` - Photo collection definitions
- `/src/views/Works/works-data.js` - Works tree data
- `/src/views/About/cv-data.js` - Artist CV (site page and generated PDF)
- `/src/views/Workshops/teaching-data.js` - Workshops, past sessions, talks and speaking photos
- `/src/views/TDReel/reel-data.js` / `reel-media.js` - Reel cards and their media keys
- `/src/media-host.js` - Hosted media base URL
- `/src/utils.js` - Core utilities and UI components  
- `/src/router/Router.js` - Navigation and routing logic
- `/src/config/contact-config.js` - Contact popup; its Services section also feeds `llms.txt` and the `index.html` JSON-LD
- `/scripts/static-pages.mjs` - Generates `llms.txt` and the marked regions of the static pages from the data files

## Future Development Notes

### When Adding New Features
1. Follow existing UI component patterns (UICornerBoxButton, etc.)
2. Implement mobile-responsive design from the start
3. Add fade animations for visual consistency
4. Test across different screen sizes and devices
5. Consider performance implications (p5.js instance cleanup)

### When Modifying Existing Features
1. Maintain backward compatibility with existing URLs
2. Preserve user experience patterns (navigation, animations)
3. Update related documentation if adding new workflows
4. Test photo optimization pipeline after structural changes

### Technical Debt & Maintenance
- **p5.js Memory Management**: Always cleanup instances on route changes
- **Asset Loading**: Implement fade animations for perceived performance
- **Mobile Performance**: Minimize graphics complexity for lower-end devices
- **Browser Compatibility**: Test across different browsers and devices
- **Breadcrumb Navigation**: When adding new compound routes (e.g., `/interactive/web`), always update `src/views/elements/breadcrumb-nav.js` to include the new path. Each segment should be independently clickable (e.g., `/interactive` and `/web` should both be navigable). This ensures proper navigation hierarchy and prevents broken breadcrumb links.

### Asset Optimization Systems

#### Live Experiences Preview Thumbnails (256x256)
- **Location**: `src/assets/interactive/live/preview-thumbs/`
- **Script**: `src/assets/interactive/live/optimize_preview_thumbs.py`
- **Usage**: Optimized thumbnails for hover previews on planet buttons
- **Integration**: Referenced via `previewThumbnail` property in `works-data.js`
- **Performance**: Reduces loading time from 100KB+ to 1.8-25.6KB per preview
- **Format**: WebP, 256x256 center-cropped squares, 85% quality

#### Photo Collection Hero Thumbnails (768x768)  
- **Location**: `src/assets/photos/hero-thumbs/`
- **Script**: `src/assets/photos/optimize_hero_thumbs.py`
- **Usage**: Optimized hero images for photo collection overview cards
- **Integration**: Referenced via `heroImageThumb` property in `photo-collections.js`
- **Performance**: 71.3% file size reduction (108-876KB → 50.6-243.3KB)
- **Format**: WebP, 768x768 center-cropped squares, 90% quality
- **Note**: Original `heroImage` preserved for gallery viewing

#### Video Loading Strategy
- **Silent previews everywhere**: Muted, `playsinline` preview loops (TD Reel) may autoplay on all devices, because they carry no audio. Sound plays only inside a viewer after a user tap or click
- **Existing Works/Photo videos**: Works videos are hosted on `media.blap64.com` (see Works Tree → Data). Still desktop only, with static thumbnails on mobile/tablet (prevents background audio issues on iPadOS)
- **HDR sources**: iPhone clips are usually HLG (BT.2020). Never just transcode them: the HDR tags get copied and browsers show the video dull and desaturated. Tone-map to SDR first with macOS `avconvert -p Preset1920x1080` (what `optimize_reel.py` does), and always write `bt709` colour tags. ffmpeg here has no zscale/libplacebo. Older 8-bit Works videos that were transcoded with their HLG tags still need real tone mapping: `avconvert` passes 8-bit HLG through untouched, so use an AVFoundation export with an `AVMutableVideoComposition` whose colour primaries, transfer and matrix are all ITU-R 709 (that's how the Works videos were fixed in Dec 2026). Relabelling the tags alone leaves them dull, and a hand-made HLG LUT oversaturates them. Check the result against a photo of the same scene. Convert Display P3 photos to sRGB (`sips -m`) before stripping metadata
- **Detection**: Uses `isDesktopOnly()` function in `utils.js` for proper device detection
- **Implementation**: Video elements only created on true desktop devices
- **iPadOS Detection**: Modern iPads (iOS 13+) report user agent as "Macintosh" instead of "iPad" - must check for `navigator.maxTouchPoints > 1` to properly detect touch-capable devices and prevent video autoplay

### OpenGraph Integration
- **File Location**: `public/og-image-2026-12.png` (1200x630, 3KB, pure black and white: the BLAP64 bitplate glyphs above "BLAP64" in BPdots weight 1000 at 100 px, aliased so its dot grid lands on whole pixels; everything fits the centre 600 px so square crops keep it). Give a new image a new filename, since scrapers cache hard
- **Build Integration**: Added to `package.json` predeploy script with `cp public/og-image-2026-12.png ./dist`
- **Meta Tags**: Complete OpenGraph implementation with dimensions and alt text
- **Deployment**: File copied to root during build for `https://blap64.com/og-image-2026-12.png` access

### Physics and Visual Separation Pattern
- **Independent Parameters**: When creating interactive UI elements with physics, separate physics calculations from visual presentation
- **Radius vs Scale**: Use `radius` for collision detection and physics interactions, `scale` for visual rendering size
- **Example**: UIWebButton class uses this pattern - radius for neighbor calculations and forces, scale for button display size

### iframe Integration for Interactive Content
- **Permissions Policy**: Always include comprehensive iframe permissions for p5.js sketches: `microphone; camera; autoplay; encrypted-media; fullscreen; geolocation; gyroscope; accelerometer; magnetometer; midi`
- **Cross-Domain Content**: Expect integration of external creative coding platforms (OpenProcessing, CodePen, p5.js Editor)
- **Interactive Media**: Plan for sketches requiring device inputs (microphone, webcam, sensors)

### Manual Preference Overrides
- **User Modifications**: When user manually adjusts code parameters (like text size, positioning), preserve those changes even when making related updates
- **Explicit Reversion Requests**: Only change manually-set values when user explicitly asks to revert specific elements

### Mobile Touch Scrolling Prevention
- **Nuclear Viewport Locking**: For modal/lightbox overlays on mobile, comprehensive scroll prevention requires locking both HTML and body elements with `position: fixed`, saving/restoring scroll position, and using `stopImmediatePropagation()` with capture-phase event listeners on both window and document
- **Event Prevention Pattern**: Use capture-phase listeners (`{ capture: true }`) and allow only iframe interactions while blocking all other touch events
- **Complete Solution**: Lock HTML and body elements, prevent ALL touch events except on iframe, save scroll position for restoration

### WebExperiences System Implementation
- **Project Structure**: Projects support both local and external URLs with `type` field, thumbnails managed via Parcel imports with `url:` prefix
- **UIWebButton HUD Styling**: Implements sci-fi aesthetic with corner brackets, status indicator dots, scan line effects, and customizable subtitle fields
- **Connection Visualization**: Animated pulse dots traveling along connections with distance-based opacity, junction nodes for longer connections
- **Asset Optimization**: Thumbnails optimized to 512px max dimension WebP format, originals stored in `thumbnails/originals/` (gitignored)
- **Project Data Fields**: Each project includes `name`, `slug`, `year`, `description`, `subtitle`, `image`, `type`, and `url` fields for comprehensive metadata

### HUD Visual Design Patterns
- **Consistent Color Scheme**: Blue theme (74, 144, 230) for web experiences, white (255) for installations, maintains visual hierarchy across sections
- **Corner Bracket System**: L-shaped targeting brackets at element corners, consistent sizing across UI components
- **Status Indicators**: Small dots, crosses, and text overlays that appear on hover/interaction states
- **Animation Timing**: Smooth fade transitions with appropriate easing, scan line effects at 0.05 speed multiplier for subtle movement

### Modal Overlay System & Mobile Integration
- **Links Button Hiding**: The bottom-right links button (`#links-container`, a dot-matrix chain icon from `dot-icon.js` that replaced the old site-guide help button) is hidden on both desktop and mobile when any modal overlay is active (infoCards, lightboxes) and dimmed while the contact popup is open
- **Breadcrumb Navigation**: Hidden only on mobile when infoCards are open (to save screen space), visible on desktop
- **Global Flag Pattern**: Use the `window.contactPopupOpen` flag for cross-component communication when p5.js bypasses CSS pointer-events. Existing checks also read `window.helpPopupOpen`, which is no longer set since the help popup was removed
- **iOS Theme Color Integration**: Dynamically update `meta[name="theme-color"]` to `#000000` when overlays open, restore to `#171717` when closed. Immediate changes work better than delayed transitions due to iOS's native fade effect
- **Rendering Order**: HUD decorations and titles must render before overlay backgrounds to be properly dimmed by semi-transparent overlays
- **Unified Animation Timing**: All modal overlays use 300ms transition duration for consistent user experience
- **Close Button Positioning**: Web Experiences uses centered close button below iframe on mobile, top-right corner on desktop. Adjust click boundaries and iframe height accordingly
- **Theme Color Cleanup**: Always restore original theme color in cleanup functions in case sketch destruction occurs while overlay is active

### Social Media Redirect System
- **Purpose**: Static HTML redirect pages solve Instagram's URL encoding issues with hashbang routes (# character gets encoded)
- **Structure**: For each SPA route like `/#/links`, create corresponding directory with `index.html` at `/links/index.html`
- **Template Requirements**: Each redirect page must include:
  - `<meta name="theme-color" content="#171717">` to match site theme and prevent white flash
  - `<meta http-equiv="refresh" content="0; url=https://blap64.com/#/[ROUTE]">` for instant redirect
  - `<script>window.location.href = "https://blap64.com/#/[ROUTE]";</script>` as JavaScript fallback
  - CSS styling: `body { background-color: #171717; color: #fff; font-family: sans-serif; margin: 0; padding: 20px; }`
  - Manual fallback link for users with JavaScript disabled
- **Current Implementation**: Redirect pages exist for `/links`, `/links/learn`, `/links/learn/workshops`, `/links/workshops` (legacy, points to `/links/learn/workshops`), `/about`, `/about/resume`, `/interactive`, `/interactive/works`, `/interactive/web`, `/interactive/live` (points to `/interactive/works`), `/interactive/workshops` (points to `/workshops`), `/workshops`, `/workshops/speaking`, and `/photo`
- **Deployment**: Redirect directories are automatically copied to `dist/` during build process via updated `predeploy` script (`cp -r links about interactive photo contact workshops dist/`)
- **Generated regions**: `<!-- generated:NAME -->` … `<!-- /generated:NAME -->` blocks in `index.html` (Person JSON-LD, services from `contact-config.js`), `interactive/works/index.html`, `workshops/index.html` and `workshops/speaking/index.html` (noscript content and JSON-LD), plus all of `llms.txt`, are written by `scripts/static-pages.mjs` from `works-data.js`, `teaching-data.js` and `contact-config.js`. Edit the data or the script, never the regions, then `npm run static:pages`. `npm test` fails when they are stale, and when a redirect page's description differs from its route's description in `Router.js`. The script loads `works-data.js` in Node by stubbing Parcel `url:` imports (`scripts/parcel-url-hooks.mjs`). Details:
  - Works are listed newest first (ties in tree order) and grouped by `delivery`; `locked` and `unlisted` works are left out. Past workshop sessions are merged across workshops, newest first, and say who each was run *with*, as on the site
  - Services are read from `contact-config.js` by matching `<h3>…</h3>` followed by `<p>…</p>` in its Services section, with links dropped. Keep that shape, or update `services()` in the script
  - Some text lives in the script itself, not the data: the Person JSON-LD fields (`personJsonLd`), the one-line `DESCRIPTION`, and in `llms.txt` the contact lines, the bio paragraph (pronouns, current roles, influences) and the Other pages list. Update them there when roles or contact details change
  - `llms.txt` states only what is true of the site: `robots.txt` has no AI or Content-Signal policy, so don't claim one. The TouchDesigner Reel is left out on purpose (it is `noindex`). A new top-level section belongs in its Other pages list
  - Pages with generated content add `line-height: 1.5` and `h2`/`ul`/`li` spacing to the template CSS below
- **Development Note**: Redirects only work after deployment or when serving built `dist/` folder - not during `npm run dev`
- **New Route Protocol**: When adding new routes to the SPA, ALWAYS create corresponding redirect pages using the established template pattern. Their `description`, `og:description` and `twitter:description` must equal the route's `description` in `Router.js` (with `&` written `&amp;`), which `npm test` checks

### SEO Implementation & Maintenance
- **Files Modified**: `index.html` (meta tags, generated JSON-LD), `src/router/Router.js` (dynamic meta updates), `package.json` (build process), plus `robots.txt`, `sitemap.xml` and the generated `llms.txt`
- **Meta Tags**: Complete OpenGraph, Twitter Cards, description, keywords, author, and canonical URL implementation
- **Dynamic Updates**: Route-specific titles and descriptions update automatically via the `routes` table in `src/router/Router.js`. The home description in `index.html`'s `<meta name="description">` must match its `'/'` entry (`npm test` checks)
- **JSON-LD Schema**: Person/Creative Technologist structured data in `index.html`, generated by `scripts/static-pages.mjs` (`personJsonLd`): update employer, location, skills there
- **Sitemap Maintenance**: Update `sitemap.xml` when adding routes or making major content changes, include new URLs in router's meta tag definitions
- **Build Integration**: `robots.txt`, `sitemap.xml` and `llms.txt` (plain-text index for AI agents, generated) automatically copy to `dist/` during deployment
- **Keywords Strategy**: Current focus includes "creative technologist, interactive media, artist, photography, installations, creative coding, p5.js, Toronto artist, AI"
- **Future Maintenance**: Update JSON-LD when career changes, add new routes to both router meta definitions and sitemap

### p5.js Event Handling Limitations
- **CSS Pointer Events**: `pointer-events: none` doesn't work with p5.js canvases - use global flag approach instead
- **Touch Event Bleeding**: Mobile touches can bleed through overlays to elements behind - implement comprehensive touch tracking and scroll detection
- **Event Bypassing**: p5.js event handlers bypass standard DOM event bubbling, requiring manual coordination with HTML elements

### WebGL Shader Loading with Parcel
- **Direct Module Imports**: Use `import shaderSource from './shader.glsl'` to import GLSL files as string content
- **Avoid URL Imports**: Do NOT use `import shaderUrl from 'url:./shader.glsl'` as this returns wrapped Parcel module URLs, not raw GLSL source
- **Shader Creation**: Use `p.createShader(vertSource, fragSource)` directly with imported string content
- **p5.js 2.0.3 Pattern**: No preload function - use async setup with direct imports for immediate access to shader strings

### CV & Resume Workflow
- **Routes**: `#/about` shows the artist CV, `#/about/resume` the technical resume, switched with the toggle buttons at the top of the CV column; the bio column is shared
- **Artist CV: the site is the source of truth.** All entries live in `src/views/About/cv-data.js` (`cvSections`: `{ title, entries: [{ year, text, note? }] }` or `{ title, roles: [{ years, role, org, bullets }] }`, plus `cvContact`). Text uses a tiny markup: `[label](href)` for links, `*text*` for titles, `[*title*](href)` for both; `#/…` routes become `https://blap64.com/#/…` in the PDF. Year spans are written `2014-2016` / `2023-Present`: the page stacks them latest first (NOW for present), the PDF prints them inline. Entries stay newest first (tests check this and that every internal link points at a real work, workshop or the speaking page)
- **PDF**: `scripts/cv-pdf.mjs` renders the same data with Playwright (Chromium) into a US Letter PDF that matches the old Pages export: BPdots weight 1000 for the name (22 pt, caps) and headings (14 pt), ZxGamut weight 300 at 10 pt / 13.2 pt for entries (1 pt between), 8 pt contact line, #171717 text, small #F3B329 arrowheads before notes and work bullets, underlined clickable links, 15 mm side margins, 40 pt top and 36 pt bottom margins (tightened from the Pages version to keep it to two pages). Repeated runs of the same work or workshop share one line, with each place still named. Work titles are plain in the PDF (italic only on the site)
- **Deploys**: `predeploy` sets `CV_MONTH` (`YYYY-MM`) once, then the Parcel build and `node scripts/cv-pdf.mjs` both use it. The script writes `dist/cv/Benjamin Lappalainen Artist CV - YYYY-MM.pdf` (what the About page's DOWNLOAD PDF links to and downloads as; the PDF title carries the month too) and a fixed-name copy `dist/cv/benjamin-lappalainen-artist-cv.pdf` as a permanent link to the latest version. Without `CV_MONTH` (dev, `npm run cv:pdf`) both use the current month. `npm run cv:pdf` writes the same file locally for preview (the dev server serves it). Stop the dev server before `npm run predeploy`, since both use `dist/`
- **Technical resume: Pages stays the source of truth.** PDF at `public/cv/Benjamin Lappalainen Technical Resume - YYYY-MM.pdf`, imported in `about.js` via `url:`; a new export means updating the import path and the matching `download="..."`, then deleting the old PDF. When asked to "sync the resume", read the PDF, diff it against the resume HTML in `about.js`, update only what changed, and show the diff before committing. The summary paragraph is left off on purpose (only the headline line shows, with the LinkedIn link beside the download link)
- **Publications**: `public/publications/` is copied to `dist/publications/` on deploy, so papers have fixed URLs (`https://blap64.com/publications/ecaade2020_393.pdf`). The old hashed path `ecaade2020_393.3197c0f5.pdf` is also copied for links in older PDFs
- **Do Not Read .pages Files**: Ask for a PDF export instead
- **Privacy Check**: no phone number or home address in the CV data or any committed PDF
- **Website-Only Links**: link entries to their works, workshop or speaking pages wherever one exists
- **Duplicate Check**: after syncing the resume, verify each `<h2>` section heading appears only once

---

*This document should be updated whenever significant architectural changes are made to the project.*