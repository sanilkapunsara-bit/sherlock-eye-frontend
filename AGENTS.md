# SherlockEye Client — Project Rules

## Mandatory UI/UX Workflow (`ui-ux-pro-max` & `improve-animations`)

All UI, styling, layout, component, and UX work in this project **must** go through the installed `ui-ux-pro-max` skill (`.agents/skills/ui-ux-pro-max/SKILL.md`), and all motion/animation work **must** follow `improve-animations` (`.agents/skills/improve-animations/AUDIT.md`) alongside the project's persisted design system.

1. **Read the Design System First**:
   - Before creating or modifying any page, component, or style, read `design-system/sherlockeye/MASTER.md` (and `design-system/sherlockeye/pages/<page>.md` if present).
2. **Query `ui-ux-pro-max` for Decisions**:
   - For new pages or major redesigns: run `python ".agents/skills/ui-ux-pro-max/scripts/search.py" "<query>" --design-system -p "SherlockEye"` (do not overwrite `MASTER.md` with `--force` unless explicitly asked).
   - For targeted UX, accessibility, form, chart, or layout concerns: run `--domain ux` (or `style`, `typography`, `color`, `icons`, `chart`).
   - For stack guidance: run `--stack react` and `--stack shadcn`.
3. **Preserve Brand Identity**:
   - SherlockEye uses a **Pure Black + Copper** dark-first palette (`#000000` / `#d98a4e`) with a **Warm Paper + Copper** light mode (`#faf7f3` / `#a5551f`), `Bricolage Grotesque` display headings, `Figtree` body text, and custom `Maname` (`public/fonts/maname.ttf`) + `Noto Sans Sinhala` support. Keep surfaces clean, flat, and human-crafted (no glowing orbs, nested double-box inputs, or SaaS clutter). Always use semantic CSS variables (`bg-background`, `text-foreground`, `text-primary`, `text-success`, `text-warning`, `text-destructive`) — never raw hex values inside components.
4. **Enforce Priority 1–10 Quality Gates**:
   - **Accessibility**: 4.5:1 minimum contrast, visible focus rings (`focus-visible:ring-2`), proper `<label htmlFor>` / `aria-label` on icon-only controls, `aria-live="polite"` for async scan/lookup results, keyboard navigation, and `scroll-padding-top` for sticky headers.
   - **Touch & Interaction**: `cursor-pointer` on clickable elements, smooth `150–300ms` transitions, comfortable touch targets, loading and error/success feedback on every form and action.
   - **Motion**: Always respect `prefers-reduced-motion: reduce`.
   - **Icons**: Use `lucide-react` SVG icons consistently (never emojis as UI icons).
   - **Navigation**: Use React Router `<Link>` / `<NavLink>` for internal routes (no full-page `<a href>` reloads).
