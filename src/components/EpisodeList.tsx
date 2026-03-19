"use client";

import { Play, Lock, Check } from "lucide-react";
import Link from "next/link";

interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  description: string | null;
  thumbnailUrl: string | null;
  hasChoice: boolean;
}

interface EpisodeListProps {
  episodes: Episode[];
  storyId: string;
  storyType: string;
  unlockedUpTo: number;
  completedEpisodes: number;
  onPaywallTrigger: () => void;
}

export function EpisodeList({
  episodes,
  storyId,
  storyType,
  unlockedUpTo,
  completedEpisodes,
  onPaywallTrigger,
}: EpisodeListProps) {
  return (
    <div className="px-4">
      <h3 className="font-display font-bold text-foreground text-lg px-0 mb-3">
        Episodes
      </h3>
      <div className="space-y-2">
        {episodes.map((ep) => {
          const isCompleted = ep.episodeNumber <= completedEpisodes;
          const isLocked = ep.episodeNumber > unlockedUpTo;
          const isCurrent = ep.episodeNumber === completedEpisodes + 1;

          const content = (
            <>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isCompleted
                    ? "bg-green-500/20"
                    : isCurrent
                      ? "bg-primary/20"
                      : isLocked
                        ? "bg-secondary"
                        : "bg-secondary"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 text-green-400" />
                ) : isLocked ? (
                  <Lock className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Play
                    className={`w-4 h-4 ${isCurrent ? "text-primary fill-primary" : "text-muted-foreground"}`}
                  />
                )}
              </div>

              <div className="text-left flex-1">
                <div className="flex gap-2 mb-0.5">
                  <span className="text-muted-foreground text-[10px] font-body">
                    EP {ep.episodeNumber}
                  </span>
                  {ep.hasChoice && storyType === "INTERACTIVE" && (
                    <span className="bg-accent text-accent-foreground text-[10px] px-1.5 py-0.5 font-display rounded-full">
                      CHOICE
                    </span>
                  )}
                  {isCurrent && (
                    <span className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 font-display rounded-full">
                      CONTINUE
                    </span>
                  )}
                </div>
                <h4 className="font-display font-semibold text-foreground text-sm">
                  {ep.title}
                </h4>
              </div>

              <span className="text-muted-foreground text-xs font-body">
                ~1 min
              </span>
            </>
          );

          if (isLocked) {
            return (
              <button
                key={ep.id}
                onClick={onPaywallTrigger}
                className="w-full flex items-center gap-3 p-3 rounded-lg transition-colors bg-secondary/50 opacity-70"
              >
                {content}
              </button>
            );
          }

          return (
            <Link
              key={ep.id}
              href={`/watch/${storyId}/${ep.episodeNumber}`}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                isCurrent
                  ? "bg-primary/10 border border-primary/30"
                  : "bg-secondary hover:bg-muted"
              }`}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
