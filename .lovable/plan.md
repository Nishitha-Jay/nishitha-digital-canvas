# Archive Phase 1: make the wall look real and dense

Visual changes only. Everything that works today stays: pan/zoom, dragging pins, strings, the photo you can wipe clear, Lights Off, sound, theme switch, list view, keyboard controls and reduced motion.

## 1. Density (7 items become about 30)
- The 7 clickable items stay as they are. Around 23 decorative pieces get added around and under them, in 4 layers (z 0-3): extra polaroids and small photos, torn paper scraps, pieces of torn headlines, ticket stubs, a coffee-ring stain, paperclips, an APPROVED stamp, pencil arrows, circled words, grid-paper sketches, washi tape strips and clusters of pushpins.
- One torn clipping is in Sinhala script (Noto Sans Sinhala), with placeholder text for you to replace.
- At least one decorative piece sits partly under a main item.
- Layout: small, slightly messy clusters, with clear space around the main items so they stay easy to read.
- Decorative pieces can't be clicked and screen readers skip them. They still get shadows and depth movement.
- All positions are fixed in advance in `src/data/board.ts`, so the wall looks the same on every visit.

## 2. Paper realism
- Each paper type gets its own texture: glossy photo, newsprint, thermal receipt, index card or sticky note.
- Torn edges are generated once per item and stay the same each visit.
- One or two items get a softly curled corner. A few get faint fold creases.
- Each item has two shadows: a tight one where it touches the wall and a wider soft one. Both always fall toward the lower right, away from the lamp. They grow when you lift an item.
- Newspaper clippings get a masthead, a dateline, text columns and a dotted print look on images. Receipts get perforated edges.

## 3. Fasteners
- Pushpins look 3D: a rounded head, a small shine spot and a shadow on the wall. They press in slightly when you grab an item.
- See-through washi tape, and plain tape strips that look a little crumpled.

## 4. Lighting and atmosphere
- The coral neon frame gets a soft glow. Every 8 to 20 seconds, at random, it flickers briefly (about 0.1 seconds).
- Warm lamp glow from the upper left.
- Fog: 2 or 3 large soft layers drifting slowly.
- Up to 60 dust specks, all drawn on one canvas.
- Darker edges around the view, plus fine film grain that changes about 8 times a second.
- Lights Off: the lamp, fog and dust follow the flashlight circle, the neon frame dims and the grain stays.
- Light theme: no neon. Sunlight comes in through a window from the upper left instead, with soft light rays and warmer dust.
- With reduced motion on, nothing moves: no flicker, drift, dust movement or grain animation.

## 5. Depth
- On desktop, the wall layers shift slightly as you move the mouse: each layer moves at most 6 px, deeper layers less. This is off on touch screens and when reduced motion is on.

## Technical details
- New `src/data/board.ts`: typed `BoardObject` (id, type, x, y, rot, z, stock, fastener, seed, decorative). It holds the 7 existing items (moved from `components/archive/data.ts`, which stays as a re-export so other files keep working) plus the decorative pieces.
- `src/components/archive/items/`: one component per type (Polaroid, Clipping, Note, IndexCard, Photo, Receipt, Ticket, Scrap, GridSketch, Stain, Stamp, PencilMark, Paperclip, Tape, PinCluster), all sharing a `Paper` wrapper for texture, shadow, curl and crease.
- `src/components/archive/hooks/`: `useSeededPolygon` (mulberry32 seeded random, memoised clip-path), `useParallax` (one rAF loop, sets the CSS var `--px/--py` on each layer container, so no per-item React re-renders), `useNeonFlicker`.
- `Atmosphere.tsx`: lamp/sun layer, fog layers that only animate transform, one dust canvas sharing the rAF, a stepped grain layer (CSS steps() on a tiled SVG noise background) and a vignette. It reads `lightsOn`, the theme and reduced motion.
- Shadows use CSS vars `--lift`. PinnedItem sets lift and pin-press on pointer down. Texture is a data-URI SVG noise with `mix-blend-mode: multiply`. There are no SVG displacement filters, and blur is used only on the 2-3 fog layers.
- Fonts: Caveat, Reenie Beanie, Special Elite, UnifrakturCook, Abril Fatface, Old Standard TT, Space Mono and Noto Sans Sinhala, loaded in index.html.
- Archive.tsx renders the decorative objects in the same zoomable board, grouped by z-layer, under the interactive pins. List view and keyboard navigation still use only the 7 main items.
- Check with Playwright: screenshots in dark, Lights Off, light theme and phone sizes; confirm dragging, opening an item and wiping the photo still work.
