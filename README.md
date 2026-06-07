# POI Scout Tokyo

An interactive POI search app built with Next.js and Mapbox GL JS. Search for restaurants, landmarks, and neighborhoods in Tokyo — results appear as markers on a live map.

## What it does

- Type any place or category (e.g. "ramen Shinjuku", "convenience store Shibuya")
- Results appear in a sidebar list and as orange markers on the map
- Click a result to fly the map to that location and open its popup
- Default view is centered on Tokyo

## Mapbox APIs used

- **Mapbox GL JS** — interactive map rendering with `dark-v11` style
- **Mapbox Geocoding API v6** — POI and place search with Tokyo proximity bias, called server-side via a Next.js API route to protect the token

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Mapbox GL JS

## Running locally

1. Get a free Mapbox token at [mapbox.com](https://mapbox.com)

2. Copy the example env file and add your token:

```bash
cp .env.local.example .env.local
# Edit .env.local and replace the placeholder with your token
```

3. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy

Deploy to Vercel and set `NEXT_PUBLIC_MAPBOX_TOKEN` in the project's environment variables.
