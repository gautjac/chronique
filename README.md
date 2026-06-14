# Chronique — Daily History Quiz

Train your sense of time. Chronique teaches the great turning points of history
the way [Galerie](https://galerie-art-quiz.netlify.app) trains the eye for
painting — not by memorizing dates off a flashcard, but by learning to recognize
an event from a vivid description and place it in its era.

The fifth member of Jac's "daily learning instrument" quartet:

- **Cadenza** — music
- **Sophia** — philosophy
- **Anthologie** — literature
- **Galerie** — art history
- **Chronique** — world history

## How it works

Each daily quiz presents 10 events as short archival **vignettes** that describe
the scene without naming it. For each, you answer two questions:

1. **Which event is this?** — identification
2. **Which era does it belong to?** — chronological placement

The reveal shows the exact date, why the event mattered, and pins it on a
**5,000-year timeline** running from the first cities to the present day. A
spaced-repetition engine surfaces the events you miss more often, and a daily
streak keeps you coming back.

## The content

73 pivotal events across 10 eras (c. 3000 BCE → present), deliberately balanced
across regions — not just Europe, but China, the Islamic world, West Africa,
Mesoamerica, South Asia, and beyond. All dates and prose were fact-checked.
The entire dataset lives in [`src/lib/events.ts`](src/lib/events.ts) — add or
edit events there.

## Tech

- **Next.js 16** (App Router) + **React 19** + **Tailwind v4**
- 100% local data — no external APIs, nothing to break, works offline
- Progress and spaced-repetition state in `localStorage`
- Deploys to Netlify (`@netlify/plugin-nextjs`)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Renaming

"Chronique" appears as a constant in copy only — `layout.tsx` (title), `page.tsx`
and `quiz/page.tsx` (the wordmark), and this README. Swap those strings to
rename the app; nothing else depends on the name.
