"use client";

import { useState, useMemo } from "react";
import { GenreFilter } from "@/components/GenreFilter";
import { StoryCard } from "@/components/StoryCard";
import { Sparkles } from "lucide-react";

interface Story {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  type: string;
  genre: string;
  totalEpisodes: number;
  rating: number;
  views: number;
}

interface Props {
  stories: Story[];
  initialGenre: string;
  initialType: string;
}

export function ExploreClient({ stories, initialGenre, initialType }: Props) {
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [selectedType, setSelectedType] = useState(initialType);

  const filteredStories = useMemo(() => {
    return stories.filter((s) => {
      if (selectedGenre !== "ALL" && s.genre !== selectedGenre) return false;
      if (selectedType !== "ALL" && s.type !== selectedType) return false;
      return true;
    });
  }, [stories, selectedGenre, selectedType]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="px-4 pt-4 pb-2">
        <h1 className="font-display font-extrabold text-foreground text-2xl">
          Explore
        </h1>
        <p className="text-muted-foreground font-body text-sm">
          Discover stories across all genres
        </p>
      </header>

      {/* Type filter */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3 hide-scrollbar">
        {[
          { id: "ALL", label: "All" },
          { id: "INTERACTIVE", label: "Interactive" },
          { id: "STANDARD", label: "Series" },
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setSelectedType(id)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all flex items-center gap-1.5 ${
              selectedType === id
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            {id === "INTERACTIVE" && <Sparkles className="w-3 h-3" />}
            {label}
          </button>
        ))}
      </div>

      <GenreFilter selected={selectedGenre} onChange={setSelectedGenre} />

      <div className="px-4 py-4">
        <p className="text-muted-foreground text-xs font-body mb-3">
          {filteredStories.length} stories found
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {filteredStories.map((story) => (
            <StoryCard key={story.id} {...story} size="large" />
          ))}
        </div>

        {filteredStories.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 text-4xl font-bold">🔍</div>
            <h3 className="font-display font-bold text-foreground text-lg">
              No stories found
            </h3>
            <p className="text-muted-foreground font-body text-sm mt-1">
              Try changing your filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
