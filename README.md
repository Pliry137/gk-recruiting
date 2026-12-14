# GK Recruiting

Private recruiting tracker for a goalkeeper in the class of 2029: school list with
keeper depth charts, email drafts, contact history, follow-up dates, film and website
link tracking.

## Layout

- `index.html` – the whole app (no build step). Talks to Supabase with the public anon key; row-level security does the access control.
- `api/v.js` – Vercel function behind `/v/<token>`: logs a film-link open and redirects to the video.
- `vercel.json` – rewrites `/v/:t` to the function.
- `gmail-sync.txt` – Google Apps Script the player installs in his own Google account. The app's Profile screen copies it with his sync token filled in.

## Deploy

Vercel project, framework preset "Other", no build command, output is the repo root.
Database tables and functions (prefix `gk_`) live in the Supabase project and are
managed as migrations there.
