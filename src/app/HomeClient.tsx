"use client";

import { FeaturedBanner } from "@/components/FeaturedBanner";
import { StoryRow } from "@/components/StoryRow";
import { Sparkles } from "lucide-react";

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
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 glass-effect border-b border-border/50">
        <div className="flex items-center justify-between px-4 pt-4 pb-2 max-w-lg mx-auto">
          <h1 className="font-display font-extrabold text-foreground text-xl">
            Kissa<span className="text-primary">TV</span>
          </h1>
          <span className="bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            Interactive
          </span>
        </div>
      </header>

      {/* Banner */}
      <div className="pt-12">
        <FeaturedBanner stories={featured} />
      </div>

      {/* Content rows */}
      <StoryRow
        title="🔥 Interactive Stories"
        stories={interactive}
        viewAllHref="/explore?type=INTERACTIVE"
        size="large"
      />

      {/* Promo card */}
      <div className="relative mx-4 mb-4 rounded-xl overflow-hidden h-56 cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />
        <div className="absolute inset-0 flex items-center p-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full">
                NEW
              </span>
            </div>
            <h3 className="font-display font-extrabold text-foreground text-xl mb-2">
              Your Story, Your Choice
            </h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed max-w-sm">
              Interactive stories let YOU decide what happens next. Choose
              between 2 paths at the end of each episode!
            </p>
          </div>
        </div>
      </div>

      <StoryRow
        title="📺 Trending Now"
        stories={standard}
        viewAllHref="/explore?type=STANDARD"
        size="medium"
      />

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
  );
}
