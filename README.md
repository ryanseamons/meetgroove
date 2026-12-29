# Groove (`meetgroove.com`)

Interactive digitized **Career Cards** and **Career Clarity Toolkit** by Ryan Seamons.

## What's Inside

- **Interactive 50-Card Exercise (`/cards`)**:
  - **Step 1 — Select Your Drivers**: 5 color-coded categories × 10 single-word topographic cards (`Pick 3` per round, optional `Take 4`).
  - **Step 2 — Narrow & Stack to Top 5**: Riffle shuffle, 1-by-1 challenger draw, drag-and-drop or 1-click **Swap**, **Tuck-Under Stack**, **Discard**, stack fan-out/promote, and reversible Discard drawer.
  - **Step 3 — Needs Met ↔ Needs Not Met**: Continuous spatial elevation map between the two anchor cards with live topographic contour lines, Zoom screen-share mode, and zero-login **Partner View** URL sharing (`/partner?d=...`).
  - **Step 4 — Past • Future • Present Conversation Guide**: Spotlight mode with Explorer vs. Manager/Partner prompt views and screen-share privacy toggle.
  - **Step 5 — Interactive 1-Page Career Roadmap**: `Why` (Top 5 + single sentence), `What` (7-minute brainstorm timer + star Top 5), `How` (5 vetting checks + `Now / Next / Later` experiments), bespoke 1-page Print/PDF stylesheet, Markdown export, and `.ics` calendar review cadence (+3 days, +1 week, +1 month, +3 months).
- **Full Business Site**: Home (`/`), Managers & Workshops (`/teams`), Reading Room (`/essays`), Story & Origin (`/about`), and Partner View (`/partner`).
- **Tactile Card Sound Engine**: Real CC0 card-open, fan, slide, place, shove, and shuffle clips from Kenney Casino Audio (`public/sfx/LICENSE-kenney.txt`), softly pitch-jittered and toggleable.

## Local Development

```bash
npm install
npm run dev      # http://127.0.0.1:4321
npm run build    # TypeScript check + production dist/
```

## Launch-Tomorrow Checklist (Cloudflare Pages + Stripe)

1. **Review the 50-card list**: Open `src/data/deck.ts`. 47 of 50 cards are directly verified from Groove's 2020–2021 photography, Forbes interview, essays, and sessions (`verifiedFromOriginal: true`); swap any of the remaining 3 (`Empathy`, `Service`, `Recognition`) or adjust any word in 30 seconds.
2. **Connect Stripe Payment Links & Inquiries**: Edit `src/config/commerce.ts`:
   - Paste Stripe Payment Links for **Career Clarity Toolkit ($39)** and **Manager & Team Kit ($249)**.
   - Optionally add a Formspree / Cloudflare Worker URL in `formEndpoint` for workshop inquiries and the physical deck print-run waitlist.
3. **Deploy to Cloudflare Pages**:
   - Push this repo to GitHub (`ryanseamons/meetgroove`).
   - Connect to Cloudflare Pages: Build command `npm run build`, Build output directory `dist`.
   - Remove the existing 302 redirect rule on `meetgroove.com` in Cloudflare DNS/Rules and attach `meetgroove.com` (+ `www.meetgroove.com`) as the custom domain on the Cloudflare Pages project.
4. **Publish the `ryanseamons.com` integration**: Review and merge the prepared branch `feat/add-groove-project` in `ryanseamons` to add Groove to `ryanseamons.com/projects/` and cross-link from career/management essays.
