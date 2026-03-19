"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Play, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

interface FeaturedStory {
  id: string;
  title: string;
  description: string;
  bannerImage: string | null;
  coverImage: string;
  type: string;
  genre: string;
  rating: number;
  totalEpisodes: number;
}

interface FeaturedBannerProps {
  stories: FeaturedStory[];
}

export function FeaturedBanner({ stories }: FeaturedBannerProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (stories.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % stories.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [stories.length]);

  if (stories.length === 0) return null;

  const story = stories[current];

  return (
    <div className="relative h-[50vh] overflow-hidden">
      <img
        src={story.bannerImage || story.coverImage}
        alt={story.title}
        className="w-full h-full object-cover transition-all duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-4 pb-8 z-30">
        <div className="flex gap-2 mb-2">
          {story.type === "INTERACTIVE" && (
            <span className="bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              INTERACTIVE
            </span>
          )}
          <span className="bg-secondary text-secondary-foreground font-display text-xs capitalize rounded-full px-2 py-0.5">
            {story.genre.toLowerCase()}
          </span>
        </div>

        <h1 className="font-display font-extrabold text-foreground text-3xl mb-1">
          {story.title}
        </h1>

        <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4 max-w-lg line-clamp-2">
          {story.description}
        </p>

        <div className="flex items-center gap-3">
          <Link
            href={`/story/${story.id}`}
            className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-bold text-base flex items-center justify-center gap-2 animate-pulse-glow max-w-xs"
          >
            <Play className="w-5 h-5 fill-primary-foreground" />
            Watch Now
          </Link>
        </div>

        <div className="flex items-center gap-3 mt-2">
          <span className="text-muted-foreground text-sm font-body flex items-center gap-1">
            ⭐ {story.rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground text-sm font-body">
            {story.totalEpisodes} Episodes
          </span>
        </div>
      </div>

      {stories.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrent((c) => (c - 1 + stories.length) % stories.length)
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 glass-effect rounded-full"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={() => setCurrent((c) => (c + 1) % stories.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 glass-effect rounded-full"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          <div className="absolute bottom-3 right-4 flex gap-1.5 z-40">
            {stories.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === current
                    ? "w-6 bg-primary"
                    : "w-1.5 bg-foreground/30 hover:bg-foreground/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
