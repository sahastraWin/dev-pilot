# DevPilot design system

## Direction
Flight deck for code. Calm, precise, instrument-panel feel. Signature: a cited answer where each source file is a "waypoint" joined by a dashed flight path (see `frontend/app/page.tsx`).

## Themes (class on <html>, CSS variables in `frontend/app/globals.css`)
- `light` (default): chart-paper white, teal accent
- `dark`: cockpit panel, bright teal
- `dusk`: Dusk Cream, warm paper, terracotta accent
- `strawberry`: cream-pink, crimson accent
- `nightflight`: navy, amber accent
`dark` and `nightflight` are dark; the `dark:` variant matches both. Add a theme = one CSS block + an entry in `components/ui/mode-toggle.tsx` + `themes` in `app/layout.tsx`.

## Depth and spacing
- Depth: borders plus a light shadow on hero cards; dark themes rely on borders (low-opacity white).
- Base unit 4px; radius scale from `--radius: 0.625rem`.
- Sidebar uses a near-canvas tone with a subtle border.

## Typography
- Headings: Space Grotesk 500-700, tight tracking, balanced wrapping.
- Body: IBM Plex Sans 400-600. Code and labels: IBM Plex Mono.
- Hierarchy through weight and muted color; numbers use `.tabular`.

## Motion
- `.dp-rise` entrance (420ms, ease-out `cubic-bezier(0.23,1,0.32,1)`, staggered by `--i`), button press `scale(0.98)`.
- Honors `prefers-reduced-motion`.

## Patterns
- Waypoint chip: mono 11px, border, bg-background, file icon in primary, line range tabular.
- Step grid: 1px gap on `bg-border` forming hairline dividers, cards on `bg-card`.
- Always use semantic tokens (`bg-card`, `text-muted-foreground`), never raw colors.
