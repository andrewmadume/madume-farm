# Madume Farm

## Public customer website

**[View Madume Farm](https://andrewmadume.github.io/madume-farm/)**

Agricultural website for Madume Farm, Marondera, Zimbabwe. GitHub Pages serves the public website; the existing public backend supplies live catalogue data and securely stores enquiries.

## Deployment

The workflow `.github/workflows/pages.yml` deploys the website when changes are pushed to `main`. It builds with `npm ci` and `npm run build:pages`, then publishes `pages-dist/` to GitHub Pages. The Pages source setting should be **GitHub Actions**.

The `github-pages/` directory contains the frontend entry point. Routes, assets, sitemap and robots.txt are built for `/madume-farm/`. The current website has no payments.

## Administration and enquiries

The password-protected administration area is hosted at https://madume-farm.the-tasseoma-1204.chatgpt.site/admin. Product, gallery and contact changes appear on the GitHub website when visitors refresh. Customer enquiries are stored by this backend, not in this public repository.

The backend permits requests from `https://andrewmadume.github.io`. Administrator APIs retain same-origin checks and password authentication. Secrets, passwords and customer records must never be committed.

## Development

Requires Node.js 22.13 or newer.

- `npm ci` — install dependencies
- `npm run dev` — preview the full website and backend
- `npm run build:pages` — build the GitHub Pages website
- `npm run dev:pages` — preview the frontend on port 5199
- `npm run build` — build the Worker backend

Backend source changes must also be deployed through the existing Sites integration; GitHub's Pages workflow only publishes the frontend. Database schema and migrations are in `db/` and `drizzle/`.

Email notifications require the secure runtime configuration `RESEND_API_KEY`, `EMAIL_FROM`, and the recipient email in administration. Requests remain stored when email is unavailable. Business contact details and availability remain configurable, and stock photos are clearly marked illustrative.
