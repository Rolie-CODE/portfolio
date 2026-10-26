# Samuel Tagoe — portfolio

React, TypeScript, Vite, and Tailwind portfolio. The visual direction and token ownership are documented in [DESIGN.md](DESIGN.md).

## Development

```sh
npm install
npm run dev
```

Vite prints the active local address. The guestbook uses `VITE_API_URL` and requires its existing backend.

## Verification

```sh
npm run build
npx tsc --noEmit -p tsconfig.app.json
npm run lint
```

For browser checks, start a dedicated Chrome instance with remote debugging, then run:

```sh
CHROME_DEBUG_URL=http://127.0.0.1:9333 PORTFOLIO_URL=http://localhost:8081 node scripts/verify-ui.mjs
```

The script requires Node 22+ and visits all routes at 1440px, 390px, and 320px. It checks overflow, navigation, project search and clearing, article destinations, gallery focus trapping and restoration, resume availability, and reduced-motion rendering. It writes screenshots to `/tmp/portfolio-*.png` and does not post guestbook messages.

The redesign passed the production build, TypeScript, browser checks, and static UI audit. ESLint has no errors and seven existing Fast Refresh warnings in shared UI primitives. Local guestbook loading was unavailable; error recovery was verified, but live posting was not.
