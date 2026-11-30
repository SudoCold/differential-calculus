# Calculus Lab

**Live website: [Open Calculus Lab](https://differential-calculus-nu.vercel.app)**

A responsive differential calculus practice website built with Next.js, React, TypeScript, and KaTeX.

## Practice
- **Differentiation:** 162 exercises covering 18 rule families, with three problems for each rule at each difficulty.
- **Related Rates:** 9 exercises.
- **Curve Sketching:** 9 exercises, with graphs and optional first-derivative overlays.
- Every problem includes a hint and an individually written step-by-step solution with intermediate algebra.
- The searchable rulebook includes all six trig, inverse trig, hyperbolic, and inverse hyperbolic derivatives.
- Progress is saved locally in the visitor's browser. Exploring a solution counts as exploration, not demonstrated mastery.

Solutions are included in the website and appear instantly. Practice and solutions work after the page loads even without network access. No API key, subscription, or external solution service is required.

## Development
Requires Node.js 22.9+ and npm.

1. Run `npm ci`.
2. Run `npm run dev`.
3. Visit http://127.0.0.1:3000.

## Verification
- `npm run typecheck`
- `npm test`: checks problem coverage, every mathematical expression, complete written solutions, and 108 additional derivative calculations using numerical differentiation.
- `npm run build`
- `npm run test:browser`: run against a local server. Checks every topic and difficulty, solutions without network access, hints, rule search, progress persistence, graph overlays, and five responsive viewport sizes. Install Chromium using `npx playwright install chromium`, or set BROWSER_EXECUTABLE_PATH. BASE_URL optionally overrides the local server address.

## Content
Problems are organized by topic and rule in `lib/problems/*.json`. Each problem contains its question, answer, hint, and explicit solution steps. Add a uniquely identified problem to the corresponding file to extend the bank.

## Deployment
Deploy the repository to Vercel with its Next.js preset. No environment variables are needed.

Fonts load from Google Fonts with system fallbacks. No accounts, analytics, or external student-data storage are included.
