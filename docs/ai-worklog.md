# AI work log

This record uses only the project prompts and workflow visible in this session.
It does not estimate time spent or claim knowledge of work outside the visible
conversation.

## Visible project prompt (verbatim)

```text
Prepare this project for technical review.

1. Run the production build and fix all errors.
2. Run TypeScript checks and linting if configured.
3. Add focused tests for real interactive behaviour, such as:
   - FAQ toggle
   - Mobile navigation
   - Gallery/dialog behaviour if present
   - Correct contact link generation
4. Use the existing test setup if available. Otherwise use a lightweight
   suitable setup, such as Vitest and React Testing Library.
5. Check for:
   - Missing assets
   - Console errors
   - React key warnings
   - Dead links
   - Unused code
   - Secrets or API keys in source
6. Keep code readable and explainable to a junior developer.
7. Do not remove important functionality just to make tests pass.

Create docs/testing.md separating:
- Tests actually executed, with results
- Manual checks actually performed
- Checks still pending

Never invent passing test results. AND Prepare the final submission deliverables.

Create a clear README containing:
- Project overview and reference URL
- Tech stack and why it was selected
- Installation and local development steps
- Build and preview commands
- Project structure
- Implemented features
- Asset sourcing notes
- Testing instructions and actual results
- Known limitations
- Deployment instructions
- A note that this is a recruitment-assignment recreation, not the
  official TeddyPups website

Create docs/ai-worklog.md using ONLY the prompts and workflow visible
in this session:
- Exact user prompts, preserving wording
- What each prompt generated or changed
- Manual edits or decisions, if known
- Remaining gaps in the record

Do not fabricate prompts, manual work, testing, or time spent.

Ensure node_modules, dist, .env and secrets are excluded appropriately.
Include .env.example only if environment variables are actually required.

Prepare the project for GitHub and deployment on an appropriate static
hosting provider. Explain the deployment settings for this Vite app.

Do not claim that a repository or live deployment exists unless it has
actually been created successfully. Ask me to connect or authorise any
required external service.
```

## Additional visible user context (verbatim)

```text
Current command-sandbox guidance, superseding earlier sandbox status:
You are *not operating in a sandboxed environment dedicated to this task*.
You may be sharing the environment with other users.
```

## What the prompt changed

- Installed the locked dependencies and added Vitest, jsdom, and React Testing
  Library because the project had no test setup.
- Added five focused interaction tests and the `test`/`test:watch` scripts.
- Removed three lint-reported unused imports and switched the header logo to the
  matching local asset already present in `public/assets/`.
- Fixed gone-home preview cards that previously linked to unavailable puppy
  detail routes; previews now lead to the Gone Home listing, while the listing's
  cards are non-links.
- Added `.env.example`, strengthened ignored environment/secret patterns, and
  added the Netlify SPA fallback.
- Added this file, [testing.md](./testing.md), and the project/deployment
  instructions in [README.md](../README.md).
- Applied compatible dependency updates after production audit found a
  vulnerable transitive websocket package. Production-only audit then reported
  zero vulnerabilities; development dependency advisories remain documented.

## Workflow and decisions visible in this session

- The first build/type-check/lint attempts could not run because dependencies
  were not installed. After `npm ci`, the build and type check passed; lint
  identified unused imports that were removed.
- The first interaction-test run had one test assertion fail because a `+` in a
  phone number was interpreted as regular-expression syntax. The selector was
  corrected and the final five-test run passed.
- Browser smoke checks revealed the gone-home preview dead link; the target was
  corrected and the production preview route crawl then found no broken
  internal routes.
- Netlify was selected for the deployment instructions because this is a Vite
  static build (`dist`) and the included `_redirects` file supports its SPA
  fallback. No hosting account was connected.
- Changes were made through repository patches and package-manager commands.
  No user-performed manual edits were reported in the visible session.

## Later user decisions visible in this session

- The user selected `connect` when asked whether to connect GitHub and Netlify
  for a live deployment.
- The user selected `repositoryName=teddy-pups-recreation` and
  `visibility=public` when asked for GitHub repository settings.
- GitHub CLI authentication was available, but the Netlify CLI was not
  installed. No repository was created or pushed, and no deployment was made.
  The existing media's redistribution rights also remain unconfirmed.

## Remaining gaps in the record

- Earlier prompts, prior manual work, and activity outside this visible session
  are unavailable; this log does not infer them.
- There is no Git repository in the working directory, so no prior Git history
  or clean/dirty baseline can be used to distinguish pre-existing edits.
- Asset rights and provenance were not established in the visible session.
- No GitHub repository, deployment, or real Supabase form submission was
  performed, and no elapsed work time was recorded.
