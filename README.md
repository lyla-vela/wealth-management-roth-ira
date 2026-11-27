# Wealth Management — Open a Roth IRA

A static, GitHub-ready copy of Lyla's Wealth Management site about opening a Roth IRA — just the basics.

- **Advisor:** Lila Vela Martinez — call or text **(408) 223-5769**
- **Palette:** deep green, gold, cream
- **Topic:** opening a Roth IRA, just the basics

## What is on the site

- The Roth IRA basics: after-tax money in (needs earned income), tax-free growth, tax-free qualified withdrawals after age 59½ and once the account has been open 5 years.
- 2026 limits: **$7,500 under age 50, $8,600 at age 50+**.
- Opening in 3 simple steps.
- Interactive "See what it could grow to" calculator — sliders for monthly contribution, years, and assumed annual return, with a live chart and contributions-vs-growth split. Clearly labeled a **hypothetical illustration only**, not a promise or guarantee.
- Callback form: full name, age, phone number. Age shows the visitor's personal 2026 limit as they type.
- Hero illustration: an inline SVG in the site palette — a wealth manager with long wavy blonde hair with warm brown strands/lowlights, a little more tan skin, deep-green blazer, showing a smiling client a rising green-and-gold growth chart on a laptop, with a gold-coin plant on the table. (The image-generation tool failed once during this build, so no generated `hero.webp` is included; the SVG is the hero art.)

## How the callback works in this static copy

1. A visitor submits the form. The lead is saved in **that visitor's browser only**, in `localStorage` under `wealth-management-roth-ira-leads`.
2. A confirmation appears with a one-tap prefilled text (`sms:+14082235769`) and a call button (`tel:+14082235769`) to Lila.
3. **No text is sent automatically.** No texting service is connected to this static site. The visitor taps send in their own messaging app.

## Advisor callback list — keyword gate

- The list is hidden by default. Click **"For Lila Vela Martinez: view callback requests"** and enter the keyword.
- **Keyword: `empowering`** (case-insensitive — "Empowering" also works).
- A wrong keyword shows an error and returns no leads.
- **"Lock the list"** hides it again.
- Note: this client-side gate is a simple privacy screen, not strong security. Anyone who knows the keyword can open the list in a browser that has saved leads. In the Muse version, the list lives in a server advisor inbox and the keyword is checked on the server.

## How to run it locally

No build step. Open `index.html` in a browser, or serve the folder:

```bash
cd wealth-management-roth-ira
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy to Vercel

This is a static site. `vercel.json` has no build step — Vercel serves the files as-is. Import this repository in the Vercel dashboard and deploy.

## Files

- `index.html` — page content and hero SVG illustration
- `styles.css` — green / gold / cream styling, responsive, reduced-motion support
- `app.js` — count-up stats, calculator + chart, form + localStorage leads, keyword gate
- `vercel.json` — static-site Vercel config
- `README.md` — this file

## Limitations vs the Muse version

- Leads are stored in the visitor's browser (`localStorage`), not in a shared server inbox — Lila will not see a lead here unless the visitor texts/calls her, or unless the same browser is used to open the keyword-gated list.
- The keyword check is client-side here, not server-side.
- The hero is an SVG illustration, not the generated image used in the Muse app.
- Educational information only. This is not financial, tax, or legal advice.
