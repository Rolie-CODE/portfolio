# Samuel Tagoe — portfolio design

## Direction

A personal software studio for prospective collaborators and employers. Lead with Samuel, his craft, and real projects. Preserve the existing dark navy, cyan, and blue identity. Use a generous editorial composition with a portrait and an understated technical annotation, then a project-led story.

## Visual system

- Canvas: #0f131a (existing background token); deeper framing #0b0e13.
- Surface: #131922; elevated #18202b; borders #283244.
- Brand cyan: #1fdfff (existing primary); supporting blue #33bbff (existing secondary).
- Text: #f2f2f2; muted #a0a5ae.
- Display: Trebuchet MS, sans-serif, tight tracking and large scale.
- Body: system sans-serif. Utility labels: ui-monospace.
- Layout: centered 1200px canvas, horizontal navigation, natural page scroll. Hero split between copy and portrait; smaller screens stack it. Rounded media panels, restrained borders, generous section spacing.
- Signature: portrait set in a cyan technical frame, with a small 'human behind the code' caption. Real imagery and real work carry the design.

## Behavior

Shared navigation across all routes; visible current page, keyboard focus, skip link. Mobile navigation stays in flow and exposes all destinations. Contact links use the existing desktop profile's email. Project cards link to existing detail routes. Preserve gallery, resume, blog, wall, and filtering functionality. Respect reduced motion and keep scrollbars usable.

## Implementation and verification

Retain React, Vite, Tailwind and existing assets; add no dependencies. CSS tokens in src/index.css own the palette, with portfolio.css owning layout and editorial components. Existing utility-based secondary routes receive explicit page and surface updates.

Commit milestones: design foundation and shared shell; home and project presentation; responsive/accessibility refinements and verification. Verify production build, TypeScript, lint, browser rendering at desktop/mobile, navigation, filters, gallery, and reduced motion. Leave pre-existing bun.lockb changes untouched.

Native select menus intentionally use the operating system popup for simple project-status and journal-topic filters. No custom popup geometry is required. Shared dialogs use the existing Radix primitive for focus trapping and Escape; gallery triggers restore focus. The guestbook preserves its API and now distinguishes failed loading from an empty collection.
