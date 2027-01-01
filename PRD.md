# PRD: My Sri Lanka Cafe Diary

PRD means Product Requirements Document. It says what we are building and why.

## Problem
I forget which cafes I like, and I can't quickly pick one for my mood and budget.

## Users
Version 1: me and visitors. Visitors can look and add reviews. They cannot change the cafe list.

## Version 1 features (done when...)
1. Landing and Explore: the landing page shows the name "The Corner Seat", coffee pictures, a small bill with "My usual order" and the number of cafes, and one "Explore" button. It opens a deck of photo cards with every cafe in the database. The top card shows the cafe photo and name.
    - "Next cafe" or a swipe sends the top card to the back. "Previous" brings it back.
    - A counter shows my place, like "1 of 2".
    - On phones there is no deck. All cafe cards lie along a dotted path, and I scroll from one to the next.
2. Cafe details: tapping the top card opens that cafe's own page, with name, address (or area), price, my note and all other details.
    - Handwritten links lead to a separate page for each part: Photos, Menu & prices, Map, What's there, Opening hours, Contact, Reviews. Each has its own link (like /cafes/neko-and-kopi/map). A part is left out when I don't know its details.
    - The photos move by themselves (a stop button shows for keyboard users). Tapping one shows it big, and a tap outside puts it back.
    - Each cafe has its own link (like /cafes/neko-and-kopi) that still works after a refresh.
    - The back button returns to the same card.
3. Mood filter: study, chill, date, friends.
4. Budget filter: shows only cafes at or under my LKR amount.
5. Study score: one point each for WiFi, plugs, quiet, AC. Unknown counts as 0 and shows as "unknown".
6. Rainy day: shows indoor cafes only.
7. Surprise me: picks one cafe from the filtered list.
8. Map: one pin per cafe, with OpenStreetMap credit.
9. Cafe passport: I can stamp a visit and write a note.

10. Reviews: anyone can add a review (nickname, 1 to 5 stars, short comment up to 500 characters) without login. It shows only after I approve it.
    - Cloudflare Turnstile (a bot check) on the form, verified by the backend.
    - No emails or phone numbers are asked for.
    - I approve or delete reviews in the Cloudflare D1 dashboard.

Stamps and visit notes are saved in the browser (localStorage).

## Not in version 1
Login, user accounts, adding cafes from the website, AI search.

## Later
Favourites, login, saving stamps in the database, AI search ("quiet cafe to finish my assignment").

## Tech stack
- Frontend: React + Vite, Leaflet
- Backend: Python + FastAPI on Cloudflare Python Workers
- Database: Cloudflare D1 (SQLite)
- Hosting: Cloudflare (free plan)

## API
- GET /api/cafes  (optional: mood, maxPrice, indoor)
- GET /api/cafes/{id}/reviews  (approved only)
- POST /api/cafes/{id}/reviews  (saved as not approved)

## Table: cafes
id, name, area, lat, lng, price_lkr, moods, wifi, plugs, quiet, ac, indoor, my_note, address, map_url, menu_url, phone, instagram_url, tiktok_url, opening_hours, price_reports, google_reviews_url
(wifi, plugs, quiet, ac, indoor: 1 = yes, 0 = no, empty = unknown)

## Table: reviews
id, cafe_id, nickname, stars, comment, approved (0 by default), created_at

## Quality (industry practice, kept small)
- Git flow: one branch per step, then a pull request into main. Never commit straight to main after step 1.
- Tests: pytest (backend rules), Vitest (frontend logic), Playwright (main user journeys: explore and open a cafe, filter, send a review).
- CI (GitHub Actions, every pull request): lint, tests, build. Merge only when green.
- CD (every merge to main): apply D1 migrations, deploy to Cloudflare, check GET /api/health.
- Database changes only through migration files.
- Separate local/test data from the live database. Tests never touch live data.
- Secrets live in GitHub Actions secrets and Cloudflare secrets, never in Git.
- Security: validate input, parameterised SQL, bot check, Dependabot updates.
- Monitoring: turn on Cloudflare Workers logs. Know how to roll back a deploy.
- README: what it is, how to run, how to test, how to deploy.

## Build order
1. Project folders and a tiny FastAPI app with /api/health, put online (check the free plan CPU limit)
2. CI/CD pipeline with one simple test
3. cafes table (migration) and my data
4. GET /api/cafes, with tests
5. Cards in React, with tests
6. Landing page, Explore deck and cafe details pages, with tests
7. Filters, study score, surprise me, with tests
8. Map
9. Cafe passport
10. Reviews: table, API, form, bot check, approval, with tests
11. Playwright journeys, logs, rollback practice, README
