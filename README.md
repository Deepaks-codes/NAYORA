# NAYORA — Smart Farming. Equal Opportunities.

NAYORA is an integrated AI-powered agricultural ecosystem connecting farmers, equipment owners, agricultural experts, and buyers.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React, Recharts
- **Backend & Database:** Supabase (Authentication, PostgreSQL, Storage, Row Level Security)
- **Deployment:** Vercel (frontend) + Supabase (backend)

## Local Installation

```bash
npm install
cp .env.example .env
npm run dev
```

## Production Build

```bash
npm run build
```

## Supabase Setup

1. Create a new Supabase project.
2. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`.
4. Without Supabase env vars, NAYORA runs in local demonstration mode with `localStorage` persistence and clearly labelled demo datasets.

## Demo Accounts (Local Mode)

Password for all demo accounts: `Password123!`
- Farmer: `farmer@nayora.in`
- Equipment Owner: `owner@nayora.in`
- Agricultural Expert: `expert@nayora.in`
- Buyer: `buyer@nayora.in`
- Platform Admin: `admin@nayora.in`
