# Samuel Tagoe — portfolio design

## Direction

A personal software studio for prospective collaborators and employers. Lead with Samuel, his craft, and real projects. Use a black and white identity with a gold accent, in light and dark themes. Use a generous editorial composition with a portrait and an understated technical annotation, then a project-led story.

## Visual system

- Light: white canvas, near-black text, light gray panels. Dark: near-black canvas (#0a0a0a), off-white text, charcoal panels. All neutrals are pure gray.
- Gold fill: `--primary`, always with dark text (`--primary-foreground`) on top.
- Gold text: `--accent-text`, darker in light mode and brighter in dark mode so it stays readable. Use it for gold text, icons, and focus rings.
- Theme: follows the system setting until the visitor uses the header toggle; next-themes stores the choice.
- Display: Trebuchet MS, sans-serif, tight tracking and large scale.
- Body: system sans-serif. Utility labels: ui-monospace.
- Layout: centered 1200px canvas, horizontal navigation, natural page scroll. Hero split between copy and portrait; smaller screens stack it. Rounded media panels, restrained borders, generous section spacing.
- Signature: portrait set in a gold technical frame, with a small 'human behind the code' caption. Real imagery and real work carry the design.

## Behavior

Shared navigation across all routes; visible current page, keyboard focus, skip link. Mobile navigation stays in flow and exposes all destinations. Contact links use the existing desktop profile's email. Project cards link to existing detail routes. Preserve gallery, resume, wall, and filtering functionality. Respect reduced motion and keep scrollbars usable.

## Implementation and verification

Retain React, Vite, Tailwind and existing assets; add no dependencies. CSS tokens in src/index.css own the palette, with portfolio.css owning layout and editorial components. Existing utility-based secondary routes receive explicit page and surface updates.

Commit milestones: design foundation and shared shell; home and project presentation; responsive/accessibility refinements and verification. Verify production build, TypeScript, lint, browser rendering at desktop/mobile, navigation, filters, gallery, and reduced motion. Leave pre-existing bun.lockb changes untouched.

Every listed project is live, so "Live" is the only status shown. Project pages pair each problem with its solution in open rows, without cards or icon tiles. Shared dialogs use the existing Radix primitive for focus trapping and Escape; gallery triggers restore focus. The guestbook preserves its API and now distinguishes failed loading from an empty collection.
