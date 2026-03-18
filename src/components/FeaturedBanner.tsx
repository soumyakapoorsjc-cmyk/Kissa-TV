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

const genreLabels: Record<string, string> = {
  ROMANCE: "Romance",
  THRILLER: "Thriller",
  COMEDY: "Comedy",
  DRAMA: "Drama",
};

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
    <div className="relative h-[70vh] max-h-[500px] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url(${story.bannerImage || story.coverImage})`,
          backgroundColor: "#1a1a1a",
        }}
      />
      <div className="gradient-overlay absolute inset-0" />
      <div className="gradient-left absolute inset-0" />

      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex items-center gap-2 mb-3">
          {story.type === "INTERACTIVE" && (
            <span className="pulse-glow flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
              <Sparkles size={12} />
              INTERACTIVE
            </span>
          )}
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {genreLabels[story.genre] || story.genre}
          </span>
          <span className="text-sm text-gray-300">
            ⭐ {story.rating.toFixed(1)}
          </span>
        </div>

        <h1 className="mb-2 text-3xl font-extrabold text-white md:text-4xl">
          {story.title}
        </h1>
        <p className="mb-4 max-w-lg text-sm text-gray-300 line-clamp-2">
          {story.description}
        </p>

        <div className="flex items-center gap-3">
          <Link
            href={`/story/${story.id}`}
            className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/30"
          >
            <Play size={18} fill="white" />
            Watch Now
          </Link>
          <span className="text-sm text-gray-400">
            {story.totalEpisodes} Episodes
          </span>
        </div>
      </div>

      {stories.length > 1 && (
        <>
          <button
            onClick={() =>
              setCurrent(
                (c) => (c - 1 + stories.length) % stories.length
              )
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() =>
              setCurrent((c) => (c + 1) % stories.length)
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white backdrop-blur-sm transition-colors hover:bg-black/70"
          >
            <ChevronRight size={20} />
          </button>

          <div className="absolute bottom-4 right-6 flex gap-1.5">
            {stories.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === current
                    ? "w-6 bg-accent"
                    : "w-1.5 bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
