# cafe-qr-pos

Browser-based cafe point of sale and table QR ordering starter built with Next.js, TypeScript, Tailwind CSS, and Dexie (IndexedDB).

Live showcase built on this architecture: [meja-saji.vercel.app](https://meja-saji.vercel.app)

## What is included

- **Guest table ordering (`/m`)**: browse categories, add items to a table order, and submit directly into IndexedDB.
- **Kitchen display (`/app/dapur`)**: station queue showing open tickets and status transitions (`queued` -> `preparing` -> `ready`).
- **Cashier desk (`/app/kasir`)**: open table bills, payment settlement, and daily shift summary.
- **Owner overview (`/app/admin`)**: menu catalog table and sales totals.
- **Local-first storage (`src/lib/db.ts`)**: typed Dexie schema so the starter runs offline with zero backend setup.

## Getting started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` to switch between guest, kitchen, cashier, and owner screens.

## Scripts

- `pnpm dev` — start local development server
- `pnpm typecheck` — run TypeScript checks
- `pnpm build` — build production bundle
