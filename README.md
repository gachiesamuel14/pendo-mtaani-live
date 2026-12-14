# Pendo Mtaani - Location-Based Dating for Kenya

**Pendo** means love. **Mtaani** means in the neighborhood.

A modern, location-based online dating platform for people in Kenya. Connect with nearby users by GPS, county, interests, tribe, religion, and lifestyle.

**Live site:** https://pendo-mtaani-live.netlify.app  
**GitHub:** https://github.com/gachiesamuel14/pendo-mtaani-live

## Core Features

- User registration & login (Supabase Auth)
- Profile setup with photos, bio, age, interests, county, tribe, religion, lifestyle mode (student / professional / church)
- GPS location permission & nearby discovery
- Distance and county-based matching
- Swipe / Like / Match system
- Real-time chat for matches (Supabase Realtime)
- Photo uploads (Supabase Storage)
- Filters: county, distance, age, tribe, interests, religion
- Safety / report system
- Premium features placeholder (M-Pesa ready)
- Localized Kenyan vibes and Sheng-friendly UI

## Tech Stack

- **Frontend**: Next.js 14+ (App Router) + TypeScript + Tailwind CSS
- **Backend / Auth / DB / Storage / Realtime**: Supabase (PostgreSQL + PostGIS)
- **Hosting**: Netlify + GitHub continuous deployment
- **Location**: Browser Geolocation API + PostGIS distance queries

## Quick Start

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Enable the **PostGIS** extension (Database → Extensions).
3. Go to SQL Editor and run the contents of `supabase/schema.sql`.
4. Create a Storage bucket named `avatars` (make it public or set appropriate policies).
5. Copy your Project URL and `anon` public key.

### 2. Environment Variables

Create `.env.local` locally and set the same in Netlify (Site settings → Environment variables):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Local Development

```bash
git clone https://github.com/gachiesamuel14/pendo-mtaani-live.git
cd pendo-mtaani-live
npm install
npm run dev
```

Open http://localhost:3000

### 4. Deploy to Netlify

1. Connect this GitHub repository to the Netlify site **pendo-mtaani-live**.
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add the two environment variables above.
5. Push to `main` → automatic deploy.

## Project Structure

- `app/` – Next.js App Router pages and components
- `lib/supabase.ts` – Supabase client
- `supabase/schema.sql` – Database schema + nearby_users RPC
- `public/` – static assets

## Roadmap / Next Steps

- Full profile photo upload flow
- Complete swipe animation
- Advanced filters UI
- Chat UI with realtime subscriptions
- Report & block system
- M-Pesa payment integration for premium
- Push notifications
- Sheng language toggle

Built with love for connecting Kenyans — from Nairobi to Mombasa, Kisumu, Kiambu and everywhere in between.
