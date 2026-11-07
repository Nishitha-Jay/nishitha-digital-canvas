# Project rules
- Archive content, decorative wall objects and board geometry live in src/data/board.ts (components/archive/data.ts re-exports it); keep concept projects explicitly distinguished from completed work to avoid misleading visitors.
- Archive decorative items are non-interactive and aria-hidden, render per z-layer (0-3) with CSS-var parallax; lighting/fog/dust/grain live in one screen-space Atmosphere layer, animating only transform and opacity.
- Use react-zoom-pan-pinch for archive camera gestures and Framer Motion for pin movement; isolate pin gestures from camera gestures so touch and mouse controls do not compete.
- Archive detail dialogs manage keyboard focus and return it to the opening control; the list uses the same content as the board.
- Archive sounds are opt-in and scoped to the archive page; release audio resources when leaving the page.- Archive easter eggs ("case files") are defined in components/archive/useCaseFiles.ts; progress lives in localStorage behind try/catch so the board works when storage is blocked.
- All programmatic archive camera moves go through flyTo in components/archive/hooks/useCamera.ts (one easing and duration model); direct user gestures cancel it, clear focus and pause the tour.
