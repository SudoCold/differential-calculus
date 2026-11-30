# Calculus Lab

A responsive differential calculus practice website built with Next.js, React, TypeScript, and KaTeX.

## Features
- Differentiation, Related Rates, and Curve Sketching.
- Easy, Medium, and Hard exercises: 72 problems total.
- 18 rule families, including all six trigonometric, inverse trigonometric, hyperbolic, and inverse hyperbolic derivatives.
- Curve-sketching solutions include plotted functions and optional first-derivative overlays.
- Searchable rulebook, hints, and per-rule practice filters.
- Step-by-step AI explanations via a server-side OpenAI Responses API route.
- Clearly labeled reference solutions if the provider is unavailable.
- Progress saved locally in the visitor's browser; reviewing a solution counts as exploration, not demonstrated mastery.

## Local development
Requires Node.js 22.9+ and npm.

1. Run `npm ci`.
2. Copy `.env.example` to `.env.local`.
3. Set `OPENAI_API_KEY` to a valid project API key.
4. Optionally change `OPENAI_MODEL` (default: `gpt-6.1-terra`).
5. Run `npm run dev` and visit http://127.0.0.1:3000.

## Verification
- `npm run typecheck`
- `npm test`
- `npm run build`
- `npm run test:browser` against a running local server (install Chromium with `npx playwright install chromium`, or set BROWSER_EXECUTABLE_PATH).

## Deploy to Vercel
Import the GitHub repository and set the framework to Next.js. Set `OPENAI_API_KEY` as a sensitive production environment variable and optionally set `OPENAI_MODEL`. Deploy using `vercel --prod`.

The API key is only accessed in the server route. Never use a NEXT_PUBLIC prefix for credentials. Environment files and Vercel metadata are gitignored.

## API design and operational limits
POST /api/solution accepts only a known problemId, with a strict 256-byte JSON limit, same-origin browser checks, response validation, and a 45-second provider timeout. There is no user-supplied prompt or arbitrary proxy endpoint. Provider responses are not stored by OpenAI through this request (`store: false`).

Successful AI solutions are cached per running instance, and concurrent requests for a problem are combined. The bounded IP rate limiter (10 requests per minute) and 20-second provider-failure cooldown are also per instance. Serverless instances do not share these limits; they are basic abuse reduction, not a global spending cap. Configure an OpenAI project budget and Vercel firewall rate limiting for wider public use.

All 72 problems have a built-in reference answer. A provider failure displays a clearly labeled worked solution. AI output can still contain mistakes, and the interface encourages checking its steps.

Fonts load from Google Fonts with system fallbacks. No analytics, accounts, or external student-data storage are included.

API reference: [OpenAI Responses API](https://developers.openai.com/api/docs/guides/structured-outputs).
