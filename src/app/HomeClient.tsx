"use client";

import { FeaturedBanner } from "@/components/FeaturedBanner";
import { StoryRow } from "@/components/StoryRow";
import { Sparkles, Film } from "lucide-react";

interface Story {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  bannerImage: string | null;
  type: string;
  genre: string;
  totalEpisodes: number;
  rating: number;
  views: number;
  featured: boolean;
}

interface HomeClientProps {
  featured: Story[];
  interactive: Story[];
  standard: Story[];
  romance: Story[];
  thriller: Story[];
  comedy: Story[];
  drama: Story[];
}

export function HomeClient({
  featured,
  interactive,
  standard,
  romance,
  thriller,
  comedy,
  drama,
}: HomeClientProps) {
  return (
    <div>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-extrabold text-white">
            Kissa<span className="text-accent">TV</span>
          </h1>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 rounded-full bg-accent/20 px-3 py-1 text-xs font-bold text-accent">
              <Sparkles size={12} />
              Interactive
            </span>
          </div>
        </div>
      </header>

      {/* Banner */}
      <div className="pt-12">
        <FeaturedBanner stories={featured} />
      </div>

      {/* Content rows */}
      <div className="mt-6">
        <StoryRow
          title="🔥 Interactive Stories"
          stories={interactive}
          viewAllHref="/explore?type=INTERACTIVE"
          size="large"
        />

        <StoryRow
          title="📺 Trending Now"
          stories={standard}
          viewAllHref="/explore?type=STANDARD"
          size="medium"
        />

        <section className="mb-8 px-4">
          <div className="rounded-2xl bg-gradient-to-r from-accent/20 via-accent/10 to-transparent p-5 border border-accent/20">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-accent/30 p-3">
                <Film size={24} className="text-accent" />
              </div>
              <div>
                <h3 className="font-bold text-white">
                  Your Story, Your Choice
                </h3>
                <p className="text-sm text-gray-400">
                  Interactive stories let YOU decide what happens next. Choose
                  between 2 paths at the end of each episode!
                </p>
              </div>
            </div>
          </div>
        </section>

        <StoryRow
          title="💕 Romance"
          stories={romance}
          viewAllHref="/explore?genre=ROMANCE"
        />

        <StoryRow
          title="🔪 Thriller"
          stories={thriller}
          viewAllHref="/explore?genre=THRILLER"
        />

        <StoryRow
          title="😂 Comedy"
          stories={comedy}
          viewAllHref="/explore?genre=COMEDY"
        />

        <StoryRow
          title="🎭 Drama"
          stories={drama}
          viewAllHref="/explore?genre=DRAMA"
        />
      </div>
    </div>
  );
}
