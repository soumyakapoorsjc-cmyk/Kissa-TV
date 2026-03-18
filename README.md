# Kissa TV - Interactive Story App

An interactive story platform where users watch episodic stories and make choices that shape the narrative. Similar to StoryTV, KukuTV, and Dramawave.

## Features

### Two Story Types
- **Interactive Stories** (10-12 episodes): Users make choices at the end of each episode, with 2 options that lead to different story paths. Episodes 2+ have the first 2 clips vary based on the previous choice, while the remaining clips are shared.
- **Standard Stories** (20-30 episodes): Traditional episodic storytelling with sequential episodes.

### Story Structure
- Each episode consists of ~10 clips, each ~6 seconds long
- Interactive stories present 2 choices at the end of each episode
- 4 genres: Romance, Drama, Thriller, Comedy

### Payment Model
- First 2 episodes are free for all stories
- **Episode Pack**: ₹50 to unlock the next batch of episodes
- **Full Access**: ₹300 for unlimited access to all episodes

## Tech Stack
- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Database**: Prisma ORM with SQLite
- **State**: Zustand for client-side state
- **Icons**: Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Set up the database
npx prisma migrate dev

# Seed the database with demo data
npx prisma db seed

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/
│   ├── api/          # API routes (stories, episodes, progress, choices, payments)
│   ├── explore/      # Browse all stories with filters
│   ├── profile/      # User profile with stats and history
│   ├── search/       # Search stories
│   ├── story/[id]/   # Story detail page
│   └── watch/[storyId]/[episodeNum]/  # Episode player
├── components/       # Reusable UI components
│   ├── BottomNav.tsx
│   ├── ChoiceScreen.tsx
│   ├── EpisodeList.tsx
│   ├── EpisodePlayer.tsx
│   ├── FeaturedBanner.tsx
│   ├── GenreFilter.tsx
│   ├── Paywall.tsx
│   ├── StoryCard.tsx
│   └── StoryRow.tsx
└── lib/
    └── db.ts         # Prisma client singleton
```

## Data Model

- **Story**: Title, description, type (STANDARD/INTERACTIVE), genre, episodes
- **Episode**: Belongs to a story, contains clips and optional choices
- **Clip**: Video content (~6s each), can be choice-specific (A/B path) or shared
- **Choice**: 2 options (A/B) presented at episode end for interactive stories
- **User Progress**: Tracks completed episodes and unlock status
- **Payment**: Records purchases (₹50 episode pack or ₹300 full access)
