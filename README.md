# Ainiverse

The AI-rendered universes behind Mộng Nam's short films. A universe here is a world with a core law, beings, institutions and a hidden thread: every short stands alone, and together they tell one story.

Sibling of [Namiverse](https://southocean.github.io/namiverse/), the atlas of the real world at its edges.

Live site: https://southocean.github.io/ainiverse/

## What's inside

- `data/universes.json`: the list of universes shown on the home page.
- `content/universes/<id>.md`: one bible per universe: core law, world, beings, institutions, thread, episodes. `u01.md` holds the first universe and its premise candidates.
- `content/characters.md`: the casting brainstorm: who could lead, who is taken and how they do, who is parked and why (16 Dec 2026).
- `data/market.json`: channels, top videos and notes for four famous figures, drawn at `#/characters/market` (17 Dec 2026).
- `content/patterns.md` and `data/consistency.json`: 14 rival channels ranked by consistent success, with views, likes and comments per video, drawn at `#/characters/patterns` (17 Dec 2026).
- `content/economics.md` and `data/economics.json`: what a Short can earn, what that lets you spend, and how to make it for about $10, drawn at `#/economics` (17 Dec 2026). Cash only; hours are never priced. Shots, tries, plans and rates are in the JSON; the prose quotes some totals, so update those too.
- `content/studios.md` and `data/studios.json`: 17 AI film studios scored and ranked, drawn at `#/characters/studios` (17 Dec 2026).
- `content/workflow.md`: the decision ladder for any piece made for many people, from values and emotional arc down to format, with the sharing research behind it.
- `content/toolkit.md`: the recipe for a good video, distilled from the channels in the lab, with examples.
- `content/technicality/*.md`: how the videos are made, step by step: start here, short form, long form, making a series, GLUMLOT's tips, tools (who uses what, and our pick). `data/rhythm.json` holds the measured shot lengths drawn on those pages.
- `content/lab/*.md` and `data/lab/*.json`: video-by-video studies of JOYRENDER (48 Shorts) and Queen Elizabeth I (41 videos). Titles, views and lengths as of 16 Dec 2026; scripts were read for analysis and only short lines are quoted.

## Adding a universe

1. Copy `content/universes/u01.md` to `content/universes/u02.md` and fill it.
2. Add an entry to `data/universes.json`.

## Running it

A static site with no build step. Serve the folder with any static server, for example `python3 -m http.server`, and open http://localhost:8000. Markdown is rendered in the browser with a vendored copy of [marked](https://marked.js.org/) (`vendor/`).
