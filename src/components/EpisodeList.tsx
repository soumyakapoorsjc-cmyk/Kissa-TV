"use client";

import { Play, Lock, Check, Sparkles } from "lucide-react";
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
    <div className="space-y-2 px-4">
      <h3 className="mb-3 text-lg font-bold text-white">Episodes</h3>
      {episodes.map((ep) => {
        const isCompleted = ep.episodeNumber <= completedEpisodes;
        const isLocked = ep.episodeNumber > unlockedUpTo;
        const isCurrent = ep.episodeNumber === completedEpisodes + 1;

        return (
          <div key={ep.id}>
            {isLocked ? (
              <button
                onClick={onPaywallTrigger}
                className="flex w-full items-center gap-3 rounded-xl bg-card-bg p-3 text-left opacity-60 transition-all hover:opacity-80"
              >
                <EpisodeContent
                  ep={ep}
                  storyType={storyType}
                  isCompleted={isCompleted}
                  isCurrent={isCurrent}
                  isLocked={isLocked}
                />
              </button>
            ) : (
              <Link
                href={`/watch/${storyId}/${ep.episodeNumber}`}
                className={`flex w-full items-center gap-3 rounded-xl bg-card-bg p-3 text-left transition-all hover:bg-card-hover ${
                  isCurrent ? "ring-1 ring-accent/50" : ""
                }`}
              >
                <EpisodeContent
                  ep={ep}
                  storyType={storyType}
                  isCompleted={isCompleted}
                  isCurrent={isCurrent}
                  isLocked={isLocked}
                />
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}

function EpisodeContent({
  ep,
  storyType,
  isCompleted,
  isCurrent,
  isLocked,
}: {
  ep: Episode;
  storyType: string;
  isCompleted: boolean;
  isCurrent: boolean;
  isLocked: boolean;
}) {
  return (
    <>
      <div
        className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg ${
          isCompleted
            ? "bg-green-600/20"
            : isCurrent
              ? "bg-accent/20"
              : isLocked
                ? "bg-gray-600/20"
                : "bg-card-hover"
        }`}
      >
        {isCompleted ? (
          <Check size={20} className="text-green-400" />
        ) : isLocked ? (
          <Lock size={18} className="text-gray-500" />
        ) : (
          <Play
            size={18}
            className={isCurrent ? "text-accent" : "text-gray-400"}
            fill={isCurrent ? "currentColor" : "none"}
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted">
            EP {ep.episodeNumber}
          </span>
          {ep.hasChoice && storyType === "INTERACTIVE" && (
            <span className="flex items-center gap-0.5 rounded-full bg-accent/20 px-1.5 py-0.5 text-[9px] font-bold text-accent">
              <Sparkles size={8} />
              CHOICE
            </span>
          )}
          {isCurrent && (
            <span className="rounded-full bg-accent/20 px-1.5 py-0.5 text-[9px] font-bold text-accent">
              CONTINUE
            </span>
          )}
        </div>
        <h4 className="text-sm font-semibold text-white truncate">
          {ep.title}
        </h4>
      </div>

      <div className="text-xs text-muted">~1 min</div>
    </>
  );
}
