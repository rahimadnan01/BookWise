# BookWise

BookWise is a single-salon appointment booking website. The implementation follows the SRS in module order. M0 provides the project foundation and design system.

## Local setup

Install Node.js 20 and run `npm ci`. Copy `.env.example` to `.env.local` when configuring the database and authentication. Run `npm run dev` and open http://localhost:3000. The component preview is at http://localhost:3000/components.

If Windows Application Control blocks Next.js's native compiler, run `npm run prepare:wasm` to prepare the official WebAssembly fallback before starting or building the app. Run it again after `npm ci`.

## Checks

- `npm run lint` runs ESLint.
- `npm run typecheck` checks strict TypeScript.
- `npm test` runs unit tests.
- `npm run test:e2e` runs the browser tests. Install Chromium first with `npx playwright install chromium`. To use an installed Chrome, set `PLAYWRIGHT_BROWSER_CHANNEL=chrome` in the environment.
- `npm run build` creates a production build.

Database, authentication and deployment setup will be documented as their modules are completed. Do not commit secrets.
