# Testing and review record

This file records checks run during this preparation. Automated/browser results
are not a substitute for the pending manual and service checks below.

## Tests and checks actually executed

- `npm ci` — completed successfully. It reported dependency advisories; a
  compatible `npm audit fix` was applied afterward.
- `npm test` — passed: 1 test file, 5 tests. Covers FAQ expand/collapse, mobile
  menu navigation, family-gallery dialog next/Escape behavior, contact links,
  and the gone-home preview destination.
- `npm run typecheck` — passed.
- `npm run lint` — passed. The first lint run identified three unused imports;
  those imports were removed.
- `npm run build` — passed. Vite produced the production bundle in `dist/`.
- Local asset reference check — passed: all 148 distinct `/assets/` references
  found in the app's content/header were present under `public/`.
- `npm audit --omit=dev` — passed: 0 production dependency vulnerabilities
  reported after compatible updates.
- Source credential-pattern scan — no common credential/token patterns found
  in `src/`. A local `.env` file is present and excluded by `.gitignore`; its
  values were not inspected or printed.

## Browser smoke checks actually performed

These were run against the local Vite development server and the production
preview, using browser automation rather than a human visual review:

- FAQ can be expanded, and its answer becomes visible.
- Mobile navigation opens and closes after selecting a route; the resulting
  route was `/puppies`.
- Contact links rendered as `tel:+971541676733` and the configured WhatsApp URL.
- Eight main routes loaded directly from the production preview with HTTP 200:
  `/`, `/puppies`, one puppy detail, `/gone-home`, `/happy-families`,
  `/how-it-works`, `/faq`, and `/contact`.
- A crawl from the main routes checked 22 reachable internal route paths; none
  returned an error/not-found page.
- Clicking a gone-home preview now opens `/gone-home`, not a missing puppy
  profile.
- No broken images were observed in the checked catalogue/preview pages and no
  browser console errors or React key warnings were captured.

## Manual checks performed

- No human visual, device, keyboard-only, or assistive-technology review was
  performed.

## Checks still pending

- Manually review visual layout at representative mobile, tablet, and desktop
  sizes, including keyboard focus and the gallery/dialog.
- Submit an enquiry against an authorized Supabase project after configuring
  the two `VITE_SUPABASE_*` variables and applying the migration. No real
  submission was made.
- Verify external WhatsApp, phone, Google Maps, and Google Fonts behavior in the
  intended deployment environment.
- Confirm rights/licensing for the existing media before public redistribution.
- The full dependency audit still reports 12 advisories in the development
  dependency tree (2 low, 9 moderate, 1 high) after non-forced updates. No
  forced major dependency upgrades were attempted.
- Authorize Netlify and perform a real deployment after confirming asset rights.
  GitHub CLI authentication is available, but no GitHub repository was created
  or pushed; no live deployment exists.
