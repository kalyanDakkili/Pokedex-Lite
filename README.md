# Pokédex Lite

A modern, production-quality Pokémon browser built with Next.js 14, TypeScript, Tailwind CSS, and Supabase authentication.

## 🌐 Live Demo
https://pokedex-lite-9dae.vercel.app

## 🚀 Tech Stack

| Tech | Reason |
|------|--------|
| **Next.js 14** | SSR support, file-based routing, Image optimization |
| **TypeScript** | Type safety, better DX, fewer runtime errors |
| **Tailwind CSS** | Rapid, consistent utility-first styling |
| **Supabase** | Drop-in OAuth (Google, GitHub) + email auth |
| **PokéAPI** | Free, comprehensive Pokémon data |
| **CSS Animations** | Custom keyframe animations for cards, modals, and hero — no extra runtime dependency |

## 📋 Features

### Mandatory
- ✅ Pokémon list from PokéAPI with images
- ✅ Loading & error states
- ✅ Responsive grid (mobile, tablet, desktop)
- ✅ Search by name (live filtering)
- ✅ Filter by type (18 types)
- ✅ Pagination (24 per page)
- ✅ Favorites with localStorage persistence
- ✅ Detail modal (stats, abilities, moves, height, weight)

### Bonus
- ✅ OAuth authentication (Google + GitHub via Supabase)
- ✅ Animations (card hover, modal entry, fade-in grid)
- ✅ SSR-ready with Next.js

## 🛠️ Setup

### 1. Clone & Install

```bash
git clone <your-repo>
cd pokedex-lite
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Get your keys from [supabase.com](https://supabase.com) → Project Settings → API.

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

> **Note**: Auth is optional! The app works fully without Supabase — just leave the env vars empty or with placeholder values. Favorites use localStorage and don't require auth.

### 3. Run Dev Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Add the env vars in Vercel dashboard under Settings → Environment Variables.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Navbar.tsx       # Sticky nav with auth state
│   ├── PokemonCard.tsx  # Grid card with favorite toggle
│   └── PokemonModal.tsx # Detail view with stats
├── hooks/
│   └── useFavorites.ts  # localStorage favorites hook
├── lib/
│   ├── pokemon.ts       # PokéAPI fetch helpers + types
│   └── supabase.ts      # Supabase client setup
├── pages/
│   ├── index.tsx        # Main explore page
│   ├── favorites.tsx    # Saved favorites page
│   ├── auth.tsx         # Login/signup with OAuth
│   ├── _app.tsx         # Supabase session provider
│   └── _document.tsx    # HTML document
└── styles/
    └── globals.css      # Global styles + CSS utilities
```

## 🎨 Design Decisions

- **Black void background** with subtle hex grid — feels like a Pokédex terminal
- **Bebas Neue** display font for that athletic, game-UI feel
- **Type-color theming** — each card glows in its primary type's color
- **Sticky controls bar** — search & filter always accessible without scrolling
- **No external UI library** — all components hand-crafted for full control

## ⚡ Performance

- Images loaded via `next/image` with `unoptimized` for external URLs
- Pokémon enrichment runs in parallel (`Promise.all`)
- Sticky nav uses `backdrop-filter: blur` — composited layer
- Minimal dependencies — fast cold starts on Vercel

## 🐛 Challenges & Solutions

**Type enrichment cost**: Fetching types requires an extra call per Pokémon (PokéAPI list endpoint doesn't include types). Solved by running all fetches in parallel with `Promise.all` and graceful fallback on failure.

**Supabase optional**: Made auth fully optional so the app doesn't crash without credentials — useful for demo/dev without a Supabase project.

**Image errors**: Official artwork isn't available for every Pokémon ID. Added `onError` fallback to sprite images.
