# SherlockEye Client

Frontend web app for **SherlockEye** — a scam-link scanner, online seller checker, and community scam wall built for Sri Lanka.

## What's Inside

- **Link Scanner (`/`)** — Paste any URL or domain to check risk score, domain age, TLS status, Google Safe Browsing, and Sri Lankan brand lookalikes, plus a live recent checks feed.
- **Shop Lookup (`/lookup`)** — Check an online shop name, social page, or phone number across community reports and social media warnings.
- **Scam Wall (`/wall`)** — Browse and filter AI-verified scam reports by type (`Call`, `SMS`, `Link`, `Online shop`), platform, or keyword, upvote reports, and inspect evidence notes.
- **Report a Scam (`/report`)** — Submit scam reports with proof screenshots (drag-and-drop, up to 5 images / 5 MB each).
- **Auth & Account (`/login`, `/register`, `/account`)** — Sign in, create an account, switch between dark/light theme and `EN` / `සිං` language, and view check history.

## Tech Stack

- React 19 + Vite 8
- React Router v7
- Tailwind CSS v4 + shadcn/ui (Radix)
- Lucide icons
- Oxlint

## Run Locally

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build
- `npm run lint` — run `oxlint`

## Connecting the Backend

Right now the app uses mock data from `src/lib/mock.js`. Search for `TODO` comments in `src/pages/` and `src/components/` to wire up your API endpoints:

- `POST /scans/link`
- `POST /lookup/shop`
- `GET /reports/wall`
- `POST /reports`
- `POST /auth/login` & `POST /auth/register`
- `GET /users/me`, `PATCH /users/me`, `PATCH /users/me/password`
