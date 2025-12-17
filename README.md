# BeyerLicensing (MVP)

A clean, maintainable music licensing catalog:
- Search + browse catalog
- Track pages with versions (Original / Alt)
- 30s preview playback (no manual preview editing)
- Supabase (Postgres) as the catalog database
- Cloudflare R2 for audio storage (next step)
- Stripe checkout (next step)

## 1) Install
```bash
npm install
```

## 2) Environment variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## 3) Run
```bash
npm run dev
```

## 4) Supabase schema
Use the SQL provided in chat (works + tracks).
