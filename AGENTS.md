# Project rules
- Archive content and board geometry live in a dedicated archive data module; keep concept projects explicitly distinguished from completed work to avoid misleading visitors.
- Use react-zoom-pan-pinch for archive camera gestures and Framer Motion for pin movement; isolate pin gestures from camera gestures so touch and mouse controls do not compete.
- Archive detail dialogs manage keyboard focus and return it to the opening control; the list uses the same content as the board.
- Archive sounds are opt-in and scoped to the archive page; release audio resources when leaving the page.