# Archive page as a moody bulletin board (coral neon)

Yes, this is doable. We'll replace the "Under Construction" page at /archive with a dark pinboard wall framed by a glowing coral neon tube, covered in pinned items you can drag, tilt and open.

## The experience
- **The wall:** dark cork/felt texture with a soft coral neon tube around the edges. The glow flickers slightly when the page loads, then hums steadily. The light fades toward the middle of the wall.
- **Moving around:** on desktop, drag the wall and use the scroll wheel or trackpad to zoom. On mobile, pinch and swipe. A "Recenter" button brings you back to the start.
- **Pinned items (one per project or idea):**
  - Polaroids: project screenshots with handwritten captions and a thumbtack
  - Torn newspaper clippings: short case-study headlines with ragged paper edges
  - Sticky notes: skills, quick facts, "coming soon" teasers
  - Index cards: tech stack lists, with masking tape at the corners
  - Red string (coral thread) linking related items, like a detective board
- **Feels physical:** items tilt toward the cursor, sway a little on their pin when dragged, and settle back into place. You can rearrange them.
- **Opening an item:** click it and it lifts off the wall, straightens out and grows into a full detail view (story, stack, GitHub/live links). Close it and it goes back to its spot.

## Brainstorm extras (pick any)
1. **Fogged frame easter egg:** a "fogged glass" photo you rub with the cursor to reveal a hidden message or photo of you.
2. **Sound (off by default):** paper rustle on hover, a tack click on drop, a faint neon hum. One mute toggle.
3. **Light switch:** a small pull-cord that turns the neon off and on. With it off, only a flashlight circle follows the cursor.
4. **"Pin a note" guestbook:** visitors leave a sticky note (needs saving online; could come later).
5. **Theme:** in light mode the wall becomes pale cork and the neon turns into a softer coral glow.
6. **Keyboard and accessibility:** arrow keys to move between items, Enter to open, and a "List view" toggle that shows the same content as a simple list.

## Content
You haven't shared projects yet, so I'll fill the board with the 3 existing Selected Works plus placeholder teasers marked "coming soon". Send real screenshots and links whenever they're ready.

## Technical details
- Keep the board as regular page elements (sharp text, clickable links, works with responsive layouts). No 3D scene.
- `react-zoom-pan-pinch` for moving and zooming the wall; framer-motion (already installed) for dragging, spring tilt and the open/close morph between board and detail view (`layoutId`).
- Neon: layered coral `box-shadow` / `drop-shadow` built from the `--primary` token, plus CSS flicker keyframes. New tokens: `--neon`, `--board`, `--paper`, `--note`.
- Torn edges: inline SVG `feTurbulence` + `feDisplacementMap` filter; tape strips with `clip-path` and `mix-blend-mode: multiply`.
- String lines: an SVG overlay layer that redraws when items move.
- Files: rewrite `src/pages/Archive.tsx`; add `src/components/archive/` (Board, PinnedItem variants, DetailOverlay, NeonFrame); keep the existing back-to-home page transition.
- Respect reduced-motion (no flicker or sway); on mobile, show items at a size you can tap and turn off tilt.
