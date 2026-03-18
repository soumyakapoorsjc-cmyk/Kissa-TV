"use client";

import { useState, useCallback } from "react";
import { Search, X, TrendingUp, Sparkles } from "lucide-react";
import { StoryCard } from "@/components/StoryCard";
import Link from "next/link";

interface Story {
  id: string;
  title: string;
  coverImage: string;
  type: string;
  genre: string;
  totalEpisodes: number;
  rating: number;
  views: number;
  description: string;
}

interface Props {
  trendingStories: Story[];
}

export function SearchClient({ trendingStories }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Story[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(
    async (searchQuery: string) => {
      setQuery(searchQuery);
      if (searchQuery.length < 2) {
        setResults([]);
        setHasSearched(false);
        return;
      }

      setIsSearching(true);
      setHasSearched(true);
      try {
        const res = await fetch(
          `/api/stories?search=${encodeURIComponent(searchQuery)}`
        );
        const data = await res.json();
        setResults(data);
      } catch {
        setResults([]);
      } finally {
        setIsSearching(false);
      }
    },
    []
  );

  const trendingTags = [
    "Romance",
    "Thriller",
    "Interactive",
    "Comedy",
    "New Releases",
    "Drama",
  ];

  return (
    <div className="min-h-screen bg-background pt-4">
      <header className="px-4 pb-4">
        <h1 className="mb-4 text-2xl font-extrabold text-white">Search</h1>

        {/* Search input */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search stories, genres..."
            className="w-full rounded-2xl bg-card-bg border border-border py-3.5 pl-11 pr-10 text-sm text-white placeholder-gray-500 outline-none focus:border-accent/50 transition-colors"
          />
          {query && (
            <button
              onClick={() => handleSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </header>

      <div className="px-4">
        {!hasSearched ? (
          <>
            {/* Trending tags */}
            <div className="mb-6">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                <TrendingUp size={16} className="text-accent" />
                Trending Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleSearch(tag)}
                    className="rounded-full bg-card-bg px-4 py-2 text-sm text-gray-300 hover:bg-card-hover hover:text-white transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending stories */}
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                🔥 Trending Stories
              </h3>
              <div className="space-y-3">
                {trendingStories.map((story, i) => (
                  <Link
                    key={story.id}
                    href={`/story/${story.id}`}
                    className="flex items-center gap-3 rounded-xl bg-card-bg p-3 transition-all hover:bg-card-hover"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-sm font-bold text-gray-500">
                      {i + 1}
                    </span>
                    <div
                      className="h-14 w-10 rounded-lg bg-cover bg-center flex-shrink-0"
                      style={{
                        backgroundImage: `url(${story.coverImage})`,
                        backgroundColor: "#2a2a2a",
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-semibold text-white truncate">
                          {story.title}
                        </h4>
                        {story.type === "INTERACTIVE" && (
                          <Sparkles size={12} className="text-accent flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-gray-500">
                        {story.genre} · {story.totalEpisodes} Eps · ⭐{" "}
                        {story.rating.toFixed(1)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : isSearching ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
            <p className="mt-3 text-sm text-gray-400">Searching...</p>
          </div>
        ) : results.length > 0 ? (
          <div>
            <p className="mb-3 text-sm text-gray-500">
              {results.length} results for &ldquo;{query}&rdquo;
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {results.map((story) => (
                <StoryCard key={story.id} {...story} size="large" />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-5xl">🔍</div>
            <h3 className="text-lg font-bold text-white">No results found</h3>
            <p className="text-sm text-gray-400">
              Try searching for something different
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
