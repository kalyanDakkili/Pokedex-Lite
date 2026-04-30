# Pokédex Lite

A web app to browse, search, filter, and collect Pokémon — built using Next.js, TypeScript, and the public PokéAPI.

🔗 **Live site:** https://pokedex-lite-9dae.vercel.app  
📁 **Repository:** https://github.com/kalyanDakkili/Pokedex-Lite

---

## Overview

The app lets you explore the full Pokémon database. You can search by name, filter by type, paginate through results, save favorites that persist across sessions, and view detailed stats for any Pokémon in a modal. It works on mobile, tablet, and desktop.

---

## Getting started locally

**1. Clone the repository**

```bash
git clone https://github.com/kalyanDakkili/Pokedex-Lite.git
cd Pokedex-Lite
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables (optional)**

The app runs fully without this step — auth is optional. If you want sign-in to work, copy the example file and add your Supabase credentials:

```bash
cp .env.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

You can get these from [supabase.com](https://supabase.com) → Project Settings → API.

**4. Start the dev server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**5. Production build**

```bash
npm run build
npm start
```

---

## Features

### Data Fetching
Pokémon data comes from [PokéAPI](https://pokeapi.co). The app fetches the list endpoint for pagination, the detail endpoint for stats and abilities, and the type endpoint for type-based filtering. Every fetch has a loading state and an error state — if something fails, an error message is shown with a retry option.

### Listing & UI
Pokémon are displayed in a card grid showing the name, image, ID, and type badges. The grid is fully responsive — 2 columns on mobile, auto-fill on tablet, wider columns on desktop. Cards have hover animations including a lift effect and a type-colored glow.

### Search
There is a text input in the sticky controls bar. As you type, it fetches the full Pokémon name list and filters it client-side, then loads details for the matched results. It is debounced by 400ms so it does not fire on every keystroke. Results update live.

### Filter by Type
A filter panel lets you pick from all 18 Pokémon types — Fire, Water, Grass, Electric, and so on. Selecting a type fetches all Pokémon of that type from the API and paginates through them. You can clear the filter at any time.

### Pagination
The list shows 24 Pokémon per page. There are previous/next buttons and numbered page buttons that update based on your current position. Pagination works for both the default list and type-filtered results.

### Favorites
Any Pokémon card has a heart button. Clicking it saves that Pokémon to your favorites. Favorites are stored in localStorage so they survive page refreshes and browser restarts. There is a dedicated Favorites page that loads and displays all your saved Pokémon.

### Detail View
Clicking any card opens a modal with the full Pokémon detail — official artwork, types, height, weight, base experience, all base stats with visual bar charts, abilities, and first 6 moves. You can close it by clicking the X button, pressing Escape, or clicking outside the modal.

### Responsive Design
Tested across mobile (360px+), tablet, and desktop. The navbar collapses to a hamburger menu on small screens. The card grid adjusts columns based on viewport. The modal is scrollable on small screens.

---

## Bonus features

### Authentication
Sign-up and sign-in using email and password via Supabase. The flow is on the `/auth` page — you create an account first, then sign in. Once signed in, your email initial appears in the navbar with a logout button. Auth is completely optional — the entire app works without it.

### Animations
- Cards lift and glow on hover with a type-colored effect
- Modal slides up when opening
- Pokémon grid fades in with staggered delays per card
- Hero Pokémon on the landing page floats in a continuous loop
- Loading states use animated dots and a spinning pokeball

### Server-Side Rendering
Built with Next.js 14 which supports SSR out of the box. Pages are server-rendered for faster initial loads and better SEO. The app uses the Next.js Image component for optimized image loading.

---

## Tech stack

| Technology | Why I used it |
|---|---|
| Next.js 14 | SSR support, file-based routing, built-in image optimization |
| TypeScript | Catches type errors early, makes the codebase easier to maintain |
| Tailwind CSS | Fast styling with utility classes, responsive breakpoints built in |
| PokéAPI | Free and comprehensive — covers everything from basic info to full stats |
| Supabase | Simple drop-in auth with minimal setup |
| Lucide React | Clean, consistent icon set |

No external UI component library — all components are hand-written.

---

## Project structure

```
src/
├── components/
│   ├── Navbar.tsx          # Top navigation, shows auth state
│   ├── PokemonCard.tsx     # Grid card with image, types, favorite toggle
│   └── PokemonModal.tsx    # Detail overlay with stats and abilities
├── hooks/
│   └── useFavorites.ts     # Manages favorites in localStorage
├── lib/
│   ├── pokemon.ts          # PokéAPI fetch functions, types, constants
│   └── supabase.ts         # Supabase client (lazy init, safe without env vars)
├── pages/
│   ├── index.tsx           # Landing page
│   ├── explore.tsx         # Main Pokémon browser with search, filter, pagination
│   ├── favorites.tsx       # Saved favorites page
│   ├── auth.tsx            # Sign up and sign in
│   ├── _app.tsx            # App wrapper
│   └── _document.tsx       # HTML document setup
└── styles/
    └── globals.css         # Global styles, keyframe animations, grid layout
```

---

## Challenges and how I solved them

**Getting type data requires an extra API call per Pokémon**

The PokéAPI list endpoint only returns names and URLs — no types. To show type badges on each card I had to fetch each Pokémon's detail individually. I solved this by running all fetches in parallel with `Promise.all` so the entire page loads in one batch instead of sequentially. There is also a `.catch()` per request so one failing fetch does not break the whole page.

**Search needed to work across the full dataset, not just the current page**

Searching only within the 24 currently loaded Pokémon would be useless. I fetch the full name list from PokéAPI (it is a lightweight response — just names and URLs), filter it client-side by the search query, then fetch details only for the matched results. The input is debounced so the request only fires when the user pauses typing.

**Images are missing for some Pokémon IDs**

The official artwork CDN does not have images for every Pokémon, especially some of the newer forms. I added a three-step fallback in the onError handler on the image element — it tries official artwork first, then home sprites, then the standard sprite. If all three fail it falls back to a pokeball placeholder.

**Auth had to be fully optional**

I did not want the app to break for anyone running it without Supabase credentials. The Supabase client is initialized lazily and only when the env vars are present. All auth-dependent UI in the navbar is conditional on whether a session exists.

**Type filter links from the homepage were not applying on the explore page**

The landing page has type buttons that link to `/explore?type=fire` and similar URLs, but the explore page was not reading the URL query parameter on load. I added a useEffect that checks router.query.type once the router is ready and pre-selects the matching filter if a valid type is passed in the URL.

---

## Deployment

The app is deployed on Vercel. To deploy your own copy:

```bash
npm i -g vercel
vercel --prod
```

Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the Vercel dashboard under Settings → Environment Variables if you want auth to work on the deployed version. The app works fine without them.

---

*Pokémon data from [PokéAPI](https://pokeapi.co). Built for a frontend developer assignment.*
