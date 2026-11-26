# TeddyPups recruitment-assignment recreation

A responsive, multi-page recreation of the TeddyPups puppy website. It includes a
puppy catalogue and profiles, family gallery, visit/contact details, and working
navigation and enquiry interfaces.

**Reference:** [https://puppy.instabizweb.com/](https://puppy.instabizweb.com/)

This is a recruitment-assignment recreation, **not the official TeddyPups
website**. It is not affiliated with or operated by the reference site's owner.

## Technology

- **React 18 and TypeScript** provide reusable UI components and typed page data.
- **Vite** provides a small, fast development server and static production build.
- **Tailwind CSS** supplies the utility-first styling used throughout the design.
- **Supabase JS** sends public enquiry-form submissions to the configured
  Supabase project. Row-level security and column permissions are defined in
  `supabase/migrations/`.
- **Vitest, jsdom, and React Testing Library** exercise user-visible interactions
  without requiring a browser or external services.

## Install and develop locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```powershell
npm ci
Copy-Item .env.example .env
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` for enquiry
submissions. These values come from your own Supabase project; never use a
service-role key in the browser app. Apply the migration in
`supabase/migrations/20261125140749_create_enquiries_table.sql` to enable the
enquiry table and its public insert-only policy. Without a configured Supabase
project, the site UI can be explored but form submissions will not be stored.

Vite prints the local development URL after startup. Stop the server with
`Ctrl+C`.

## Build and preview

```powershell
npm run build
npm run preview
```

The production files are written to `dist/`. `npm run preview` serves that
directory locally for a final production-build check.

## Project structure

```text
public/assets/       Local images, videos, and logo
public/_redirects    Netlify single-page-app route fallback
src/components/      Shared navigation, cards, forms, and dialog components
src/data/            Site details, puppy records, FAQs, and gallery data
src/lib/              Small router and Supabase client
src/pages/            Catalogue, puppy detail, FAQ, and other route pages
src/sections/         Homepage sections
src/test/             Interaction tests and test setup
supabase/migrations/  Enquiry table and row-level security policy
docs/                 Testing record and AI work log
```

## Implemented features

- Responsive homepage and navigation across home, puppies, gone-home,
  happy-families, how-it-works, FAQ, contact, and puppy-detail routes.
- Expandable FAQ answers and a mobile navigation dialog.
- Puppy profile galleries, available-puppy catalogue, and family photo gallery.
- Contact and puppy enquiry forms with client-side validation and visible
  submission errors.
- Phone, WhatsApp, and map links; sticky mobile contact actions.
- Local image/video assets, keyboard-accessible dialogs, and reduced-motion
  styling.

## Asset sourcing

The images, videos, and logo currently used by the app are present under
`public/assets/`; the app references them locally rather than hot-linking the
reference site's image files. The visual reference and its copy informed the
recreation. Asset ownership/licensing details were not provided with the
project, so confirm permission for public redistribution before deployment.
Google Fonts are requested from Google Fonts at runtime.

## Testing

Run:

```powershell
npm test
npm run typecheck
npm run lint
npm run build
```

Latest recorded results: **5/5 tests passed**, and type-check, lint, and
production build passed. The browser smoke check found no broken internal
routes or console errors. The production-only dependency audit reported zero
vulnerabilities; the full development dependency tree still has advisories.
The checks actually executed and their results are recorded in
[docs/testing.md](docs/testing.md). That record distinguishes automated checks
from manual checks and lists work still pending.

## Known limitations

- Enquiry submissions require the project's own configured Supabase URL/key
  and the supplied database migration; no external Supabase instance is
  provisioned by this project.
- Exact visual details are a recreation, not a pixel-perfect copy.
- Asset licensing/provenance needs confirmation before public redistribution.
- No GitHub repository or live deployment has been created as part of this
  preparation.

## GitHub handoff (not performed)

Create an empty GitHub repository, then from the project directory run:

```powershell
git init
git add .
git commit -m "Prepare TeddyPups recreation for review"
git branch -M main
git remote add origin https://github.com/<account>/<repository>.git
git push -u origin main
```

The `.gitignore` excludes local environment files, dependencies, and build
output. Review the staged files before the first push; commit `.env.example`,
not `.env`.

## Deployment (Netlify)

This is a Vite static site. To deploy it with Netlify:

1. Push this project to a GitHub repository, then connect or authorize that
   repository in Netlify.
2. Set the build command to `npm run build` and the publish directory to
   `dist`.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under the Netlify site's
   environment variables, then redeploy. Use only the public anon key; never
   expose a Supabase service-role key.
4. The included `public/_redirects` file is copied into the build and forwards
   deep links to `index.html`, so client-side routes work on refresh.

No hosting account has been connected or authorized, and no repository or
deployment exists yet. Connect/authorize GitHub and Netlify before requesting a
live deployment.
