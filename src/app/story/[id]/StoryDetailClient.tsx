"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Play,
  Sparkles,
  Star,
  Eye,
  Calendar,
  Share2,
  Heart,
} from "lucide-react";
import { EpisodeList } from "@/components/EpisodeList";
import { Paywall } from "@/components/Paywall";
import { StoryRow } from "@/components/StoryRow";

interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  description: string | null;
  thumbnailUrl: string | null;
  choices: { id: string }[];
}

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
  createdAt: Date;
  episodes: Episode[];
}

interface RelatedStory {
  id: string;
  title: string;
  coverImage: string;
  type: string;
  genre: string;
  rating: number;
  totalEpisodes: number;
  views: number;
}

interface Progress {
  completedEpisodes: number;
  unlockedUpTo: number;
  hasPaid: boolean;
}

interface Props {
  story: Story;
  progress: Progress | null;
  relatedStories: RelatedStory[];
}

function formatViews(views: number): string {
  if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
  if (views >= 1000) return `${(views / 1000).toFixed(0)}K`;
  return views.toString();
}

const genreLabels: Record<string, string> = {
  ROMANCE: "Romance",
  THRILLER: "Thriller",
  COMEDY: "Comedy",
  DRAMA: "Drama",
};

export function StoryDetailClient({
  story,
  progress,
  relatedStories,
}: Props) {
  const router = useRouter();
  const [showPaywall, setShowPaywall] = useState(false);
  const [liked, setLiked] = useState(false);
  const [currentProgress, setCurrentProgress] = useState<Progress>(
    progress || { completedEpisodes: 0, unlockedUpTo: 2, hasPaid: false }
  );

  const nextEpisode = currentProgress.completedEpisodes + 1;
  const canContinue = nextEpisode <= story.totalEpisodes;

  const handleWatch = () => {
    const ep = Math.min(nextEpisode, story.totalEpisodes);
    if (ep > currentProgress.unlockedUpTo) {
      setShowPaywall(true);
    } else {
      router.push(`/watch/${story.id}/${ep}`);
    }
  };

  const handlePurchase = (paymentType: string) => {
    const newUnlocked =
      paymentType === "FULL_ACCESS" ? story.totalEpisodes : 7;
    setCurrentProgress((prev) => ({
      ...prev,
      hasPaid: true,
      unlockedUpTo: newUnlocked,
    }));
    setShowPaywall(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative h-[50vh] max-h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${story.bannerImage || story.coverImage})`,
            backgroundColor: "#1a1a1a",
          }}
        />
        <div className="gradient-overlay absolute inset-0" />

        <div className="absolute top-4 left-4 z-10">
          <button
            onClick={() => router.back()}
            className="rounded-full bg-black/50 p-2 backdrop-blur-sm"
          >
            <ArrowLeft size={20} className="text-white" />
          </button>
        </div>

        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className="rounded-full bg-black/50 p-2 backdrop-blur-sm"
          >
            <Heart
              size={20}
              className={liked ? "text-accent fill-accent" : "text-white"}
            />
          </button>
          <button className="rounded-full bg-black/50 p-2 backdrop-blur-sm">
            <Share2 size={20} className="text-white" />
          </button>
        </div>
      </div>

      {/* Story info */}
      <div className="relative -mt-20 px-4">
        <div className="flex items-center gap-2 mb-3">
          {story.type === "INTERACTIVE" && (
            <span className="pulse-glow flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
              <Sparkles size={12} />
              INTERACTIVE
            </span>
          )}
          {story.type === "STANDARD" && (
            <span className="flex items-center gap-1 rounded-full bg-blue-600/80 px-3 py-1 text-xs font-bold text-white">
              SERIES
            </span>
          )}
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {genreLabels[story.genre]}
          </span>
        </div>

        <h1 className="mb-2 text-3xl font-extrabold text-white">
          {story.title}
        </h1>

        <div className="mb-3 flex items-center gap-4 text-sm text-gray-400">
          <span className="flex items-center gap-1">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            {story.rating.toFixed(1)}
          </span>
          <span className="flex items-center gap-1">
            <Eye size={14} />
            {formatViews(story.views)}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={14} />
            {story.totalEpisodes} Episodes
          </span>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-gray-300">
          {story.description}
        </p>

        {story.type === "INTERACTIVE" && (
          <div className="mb-4 rounded-xl bg-accent/10 border border-accent/20 p-3">
            <p className="text-xs text-accent font-medium">
              🎮 Interactive Story — Make choices at the end of each episode.
              Your decisions shape the story! Each episode has ~10 clips of ~6
              seconds each.
            </p>
          </div>
        )}

        {/* CTA buttons */}
        <div className="mb-6 flex gap-3">
          <button
            onClick={handleWatch}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-accent py-4 text-sm font-bold text-white shadow-lg shadow-accent/30 transition-all hover:bg-accent-light"
          >
            <Play size={18} fill="white" />
            {currentProgress.completedEpisodes > 0
              ? `Continue Ep ${nextEpisode}`
              : "Start Watching"}
          </button>
        </div>

        {/* Progress indicator */}
        {currentProgress.completedEpisodes > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
              <span>Progress</span>
              <span>
                {currentProgress.completedEpisodes}/{story.totalEpisodes}{" "}
                episodes
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-accent"
                style={{
                  width: `${(currentProgress.completedEpisodes / story.totalEpisodes) * 100}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Payment info */}
        {!currentProgress.hasPaid && (
          <div className="mb-6 rounded-xl bg-card-bg p-4 border border-border">
            <h3 className="text-sm font-bold text-white mb-2">
              📢 Free Preview
            </h3>
            <p className="text-xs text-gray-400 mb-2">
              Watch the first 2 episodes for free! Then choose a plan:
            </p>
            <div className="flex gap-3 text-xs">
              <div className="flex-1 rounded-lg bg-white/5 p-2 text-center">
                <span className="font-bold text-white">₹50</span>
                <p className="text-gray-500">Episode Pack</p>
              </div>
              <div className="flex-1 rounded-lg bg-accent/10 p-2 text-center border border-accent/20">
                <span className="font-bold text-accent">₹300</span>
                <p className="text-gray-500">Full Access</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Episodes */}
      <div className="mt-2 pb-8">
        <EpisodeList
          episodes={story.episodes.map((ep) => ({
            id: ep.id,
            episodeNumber: ep.episodeNumber,
            title: ep.title,
            description: ep.description,
            thumbnailUrl: ep.thumbnailUrl,
            hasChoice: ep.choices.length > 0,
          }))}
          storyId={story.id}
          storyType={story.type}
          unlockedUpTo={currentProgress.unlockedUpTo}
          completedEpisodes={currentProgress.completedEpisodes}
          onPaywallTrigger={() => setShowPaywall(true)}
        />
      </div>

      {/* Related Stories */}
      {relatedStories.length > 0 && (
        <div className="mt-4 pb-8">
          <StoryRow
            title="You May Also Like"
            stories={relatedStories}
            size="small"
          />
        </div>
      )}

      {/* Paywall Modal */}
      {showPaywall && (
        <Paywall
          storyTitle={story.title}
          storyId={story.id}
          onClose={() => setShowPaywall(false)}
          onPurchase={handlePurchase}
        />
      )}
    </div>
  );
}
