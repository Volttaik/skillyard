# Skillyard — the campus course hub

Skillyard is a marketplace where students buy practical, career-ready courses — web development, affiliate marketing, writing, UI/UX design, digital marketing, data and business — and instructors publish and sell their own.

Built with **Next.js 15 (App Router)**, **Tailwind CSS**, **Framer Motion** and a **Turso (libSQL)** database.

## Features

- **Catalogue** — search and filter courses by category and level, with course pages showing outcomes, curriculum and instructor.
- **Accounts** — email + password sign-up and login (bcrypt hashed passwords, signed JWT session cookie).
- **Checkout** — buy a course once for lifetime access; purchases are stored per user.
- **My learning** — track progress through purchased courses.
- **Teaching** — create, edit, publish/unpublish and delete your own courses with cover images.
- **Mentorship** — list 1:1 sessions in the Mentors directory, with WhatsApp / call / email contact buttons.
- **Light & dark themes**, fully responsive with a mobile bottom nav.
- **Public JSON API** — `GET /api/courses`, `GET /api/courses/:id`, `GET /api/mentors`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run db:setup             # creates tables + seeds sample courses
npm run dev
```

Open http://localhost:3000.

> Without `TURSO_DATABASE_URL`, the app uses a local SQLite file (`skillyard.db`) so you can try it immediately. Tables are also created and seeded automatically on first request.

### Setting up Turso

```bash
turso db create skillyard
turso db show skillyard --url        # -> TURSO_DATABASE_URL
turso db tokens create skillyard     # -> TURSO_AUTH_TOKEN
```

Set `AUTH_SECRET` to a long random string (`openssl rand -base64 32`).

## Deploying (Vercel)

1. Import this repo in Vercel.
2. Add `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` and `AUTH_SECRET` as environment variables.
3. Deploy. Run `npm run db:setup` once locally against the production database, or let the first request create it.

## Project structure

```
src/
  app/            routes (pages, server actions in actions.ts, API routes in api/)
  components/     UI (views/ are page bodies, ui/ are shadcn primitives)
  lib/            db.ts (Turso client + schema), queries.ts, auth.ts, data.ts (seed data)
scripts/setup-db.ts
public/images/    campus and course photography
```

## Payments

Checkout currently records the purchase directly. To take real payments, start a Paystack or Flutterwave transaction in `CheckoutView` and verify it inside the `buyCourse` server action (`src/app/actions.ts`) before recording the purchase.
