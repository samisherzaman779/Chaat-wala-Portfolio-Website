# Chana Chat — Next.js Port

Same site, same design, same behavior as the original single-file HTML build —
rebuilt in Next.js 15 (App Router) + TypeScript + Zustand, with the Groq chat
assistant as a native Route Handler instead of a separate Express server.

## Run it locally

```bash
npm install
cp .env.example .env.local
# open .env.local and paste your key from https://console.groq.com/keys
npm run dev
```

Open http://localhost:3000

## What changed vs. the original single-file build (and what didn't)

**Didn't change:** the design, copy, colors, fonts, animations, and every
interaction — menu filtering, the product modal, Build Your Chaat pricing,
the gallery lightbox, live opening-hours status, WhatsApp ordering, and the
chat assistant all behave exactly the same. `app/globals.css` is the exact
same CSS as before, byte-for-byte from the original `<style>` block.

**Changed (structure only, to make it a proper Next.js project):**
- One HTML file → components (`components/*.tsx`), one per section.
- Inline `<script>` state → React state, plus a small Zustand store
  (`store/useUIStore.ts`) for state shared across components: which product
  modal is open, which gallery image is open, mobile nav open/closed, and
  the chat panel/history.
- Hardcoded JS objects → typed data files (`data/business.ts`,
  `data/products.ts`, `data/gallery.ts`, `data/reviews.ts`,
  `data/builder.ts`), typed against `types/index.ts`.
- The Express server → a Next.js Route Handler at `app/api/chat/route.ts`.
  Same proxy behavior: the Groq API key only ever lives server-side.
- WhatsApp message-building and opening-hours logic moved into `lib/` as
  plain, testable functions instead of being embedded in `<script>`.

## Project structure

```
app/
  layout.tsx        — fonts, metadata
  globals.css        — all styling (unchanged from the original)
  page.tsx            — assembles all sections in the same order
  api/chat/route.ts   — Groq proxy (server-only)
components/           — one component per section/interactive piece
data/                 — business info, menu, gallery, reviews, builder config
lib/                  — WhatsApp URL builder, opening-hours logic, Groq system prompt
store/useUIStore.ts   — shared client UI state (Zustand)
types/index.ts         — shared TypeScript types
```

## Updating real business data

Everything is centralized — update these two files and the whole site
(including the chat assistant's answers) follows:

- `data/business.ts` — name, phone, WhatsApp number, address, maps URL, hours
- `data/products.ts` — menu items, prices, availability

`lib/groq.ts` builds the assistant's system prompt directly from these files,
so the bot never drifts out of sync with what's shown on the page.

## Verified

- `npx tsc --noEmit` — no type errors
- `npx eslint .` — no errors or warnings
- `npm run build` — clean production build (`/` prerendered static,
  `/api/chat` server-rendered on demand)

## Deploying

Any Node/Next-compatible host works (Vercel, Railway, Render, a VPS with
`next start`, etc.) — set `GROQ_API_KEY` (and optionally `GROQ_MODEL`) as
environment variables there. Don't commit `.env.local`.
