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

  const handleSearch = useCallback(async (searchQuery: string) => {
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
  }, []);

  const trendingTags = [
    "Romance",
    "Thriller",
    "Interactive",
    "Comedy",
    "New Releases",
    "Drama",
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="px-4 pt-4 pb-4">
        <h1 className="font-display font-extrabold text-foreground text-2xl mb-4">
          Search
        </h1>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search stories, genres..."
            className="w-full rounded-xl bg-secondary border border-border py-3 pl-11 pr-10 text-sm text-foreground font-body placeholder-muted-foreground outline-none focus:border-primary/50 transition-colors"
          />
          {query && (
            <button
              onClick={() => handleSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      <div className="px-4">
        {!hasSearched ? (
          <>
            <div className="mb-6">
              <h3 className="font-display font-bold text-foreground text-base mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Trending Searches
              </h3>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleSearch(tag)}
                    className="bg-secondary text-secondary-foreground hover:bg-muted rounded-full px-4 py-1.5 text-sm font-body transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-foreground text-base mb-3">
                🔥 Trending Stories
              </h3>
              <div className="space-y-2">
                {trendingStories.map((story, i) => (
                  <Link
                    key={story.id}
                    href={`/story/${story.id}`}
                    className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors bg-secondary hover:bg-muted"
                  >
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-muted text-muted-foreground font-display font-bold text-sm">
                      {i + 1}
                    </span>
                    <div
                      className="h-14 w-10 rounded-lg bg-cover bg-center flex-shrink-0 overflow-hidden"
                      style={{
                        backgroundImage: `url(${story.coverImage})`,
                        backgroundColor: "hsl(var(--muted))",
                      }}
                    />
                    <div className="text-left flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-display font-bold text-foreground text-sm truncate">
                          {story.title}
                        </h4>
                        {story.type === "INTERACTIVE" && (
                          <Sparkles className="w-3 h-3 text-primary flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-muted-foreground text-[10px] font-body">
                        {story.genre.toLowerCase()} · {story.totalEpisodes} Eps
                        · ⭐ {story.rating.toFixed(1)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </>
        ) : isSearching ? (
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent mx-auto" />
              <p className="text-muted-foreground font-body text-sm mt-3">
                Searching...
              </p>
            </div>
          </div>
        ) : results.length > 0 ? (
          <div>
            <p className="text-muted-foreground text-xs font-body mb-3">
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
            <div className="mb-4 text-4xl font-bold">🔍</div>
            <h3 className="font-display font-bold text-foreground text-lg">
              No results found
            </h3>
            <p className="text-muted-foreground font-body text-sm mt-1">
              Try searching for something different
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
