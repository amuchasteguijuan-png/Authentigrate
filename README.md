# Authentigrate — Cultural Navigators (PoC)

A mobile-first proof of concept for a marketplace connecting **Cultural Navigators** — licensed coaches, therapists, and cross-cultural mentors — with expats and people adjusting to life in a new country.

All data is local and mocked. No database, no payments, no real auth. The AI chatbot runs 100% client-side with canned responses.

## Stack

- Next.js 14 (App Router) + TypeScript
- TailwindCSS + shadcn-style primitives (Radix under the hood)
- Lucide icons
- Zero external services

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Best viewed first in mobile viewport (iPhone 14 Pro preset in DevTools).

## Demo script

1. Land on **Discover** — scroll the feed of 14 navigators. Notice the certifications and hourly rate on each card.
2. Tap a navigator → see full bio, credentials, approach, availability strip, reviews. Tap **Book a session**.
3. Pick a slot, pick a topic, confirm — fake success screen.
4. Go to **Content** — filter by category, open an article.
5. Go to **Chat** — "Your AI Navigator — free while you explore". Try: "I feel homesick", "How do I make friends?", "I'm anxious about my visa". After several turns a banner suggests booking a real human.
6. Go to **Me** — saved navigators, upcoming (fake) session, subscription teaser.

## What's mocked

- 14 navigator profiles with real-looking certifications (ICF, NBHWC, LMFT, LPC, LCSW, CCTP, SIETAR, CQ).
- 18 content items (articles + video posters) across 6 wellness/expat categories.
- AI chat: keyword-routed canned responses, typing indicator, localStorage persistence.
- Booking: fake slots, fake confirmation.

## Out of scope

Real auth, real payments, real video, real calendar, real LLM, backend, i18n, tests.
