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
      <div className="relative h-[50vh]">
        <img
          src={story.bannerImage || story.coverImage}
          alt={story.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

        <div className="absolute top-4 left-4 z-10">
          <button
            onClick={() => router.back()}
            className="p-2 glass-effect rounded-full"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className="p-2 glass-effect rounded-full"
          >
            <Heart
              className={`w-5 h-5 ${liked ? "text-primary fill-primary" : "text-foreground"}`}
            />
          </button>
          <button className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Story info */}
      <div className="relative -mt-20 px-4">
        <div className="flex gap-2 mb-2">
          {story.type === "INTERACTIVE" && (
            <span className="bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              INTERACTIVE
            </span>
          )}
          {story.type === "STANDARD" && (
            <span className="bg-primary text-primary-foreground text-[10px] font-display font-bold px-2 py-0.5 rounded-full">
              SERIES
            </span>
          )}
          <span className="bg-secondary text-secondary-foreground font-display text-xs capitalize rounded-full px-2 py-0.5">
            {story.genre.toLowerCase()}
          </span>
        </div>

        <h1 className="font-display font-extrabold text-foreground text-2xl mb-2">
          {story.title}
        </h1>

        <div className="flex items-center gap-3 mb-3">
          <span className="text-muted-foreground text-sm font-body flex items-center gap-1">
            <Star className="w-4 h-4 text-primary fill-primary" />
            {story.rating.toFixed(1)}
          </span>
          <span className="text-muted-foreground text-sm font-body flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {formatViews(story.views)}
          </span>
          <span className="text-muted-foreground text-sm font-body flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {story.totalEpisodes} Eps
          </span>
        </div>

        <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
          {story.description}
        </p>

        {story.type === "INTERACTIVE" && (
          <div className="mb-4 rounded-xl bg-primary/10 border border-primary/20 p-3">
            <p className="text-accent text-xs font-body">
              🎮 Interactive Story — Make choices at the end of each episode.
              Your decisions shape the story! Each episode has ~10 clips of ~6
              seconds each.
            </p>
          </div>
        )}

        {/* CTA */}
        <button
          onClick={handleWatch}
          className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-bold text-base flex items-center justify-center gap-2 animate-pulse-glow mb-4"
        >
          <Play className="w-5 h-5 fill-primary-foreground" />
          {currentProgress.completedEpisodes > 0
            ? `Continue Ep ${nextEpisode}`
            : "Start Watching"}
        </button>

        {/* Progress */}
        {currentProgress.completedEpisodes > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-muted-foreground text-xs font-body mb-1">
              <span>Progress</span>
              <span>
                {currentProgress.completedEpisodes}/{story.totalEpisodes}
              </span>
            </div>
            <div className="w-full h-1 bg-foreground/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{
                  width: `${(currentProgress.completedEpisodes / story.totalEpisodes) * 100}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Pricing info */}
        {!currentProgress.hasPaid && (
          <div className="mb-4 rounded-xl bg-secondary border border-border p-4">
            <h3 className="font-display font-bold text-foreground text-sm mb-2">
              📢 Free Preview
            </h3>
            <p className="text-muted-foreground font-body text-xs mb-3">
              First 2 episodes are free! Then choose a plan:
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted p-3 text-center">
                <span className="font-display font-extrabold text-foreground text-lg">
                  ₹50
                </span>
                <p className="text-muted-foreground text-[10px] font-body">
                  Episode Pack
                </p>
              </div>
              <div className="rounded-lg bg-primary/10 border border-primary/30 p-3 text-center">
                <span className="font-display font-extrabold text-primary text-lg">
                  ₹300
                </span>
                <p className="text-muted-foreground text-[10px] font-body">
                  Full Access
                </p>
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
        <div className="pb-8">
          <StoryRow
            title="You May Also Like"
            stories={relatedStories}
            size="small"
          />
        </div>
      )}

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
