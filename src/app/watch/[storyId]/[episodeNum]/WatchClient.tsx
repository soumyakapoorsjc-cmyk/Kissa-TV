"use client";

import { EpisodePlayer } from "@/components/EpisodePlayer";

interface Clip {
  id: string;
  clipNumber: number;
  videoUrl: string;
  duration: number;
  choicePath: string | null;
}

interface Choice {
  id: string;
  optionA: string;
  optionB: string;
  descriptionA: string | null;
  descriptionB: string | null;
}

interface WatchClientProps {
  storyId: string;
  storyTitle: string;
  storyType: string;
  episodeId: string;
  episodeNumber: number;
  episodeTitle: string;
  totalEpisodes: number;
  clips: Clip[];
  choice: Choice | null;
  previousChoice: string | null;
}

export function WatchClient(props: WatchClientProps) {
  return <EpisodePlayer {...props} />;
}
