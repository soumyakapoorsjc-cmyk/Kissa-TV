import { prisma } from "@/lib/db";
import { WatchClient } from "./WatchClient";
import { notFound, redirect } from "next/navigation";

interface Props {
  params: Promise<{ storyId: string; episodeNum: string }>;
  searchParams: Promise<{ choice?: string }>;
}

export default async function WatchPage({ params, searchParams }: Props) {
  const { storyId, episodeNum } = await params;
  const { choice } = await searchParams;
  const episodeNumber = parseInt(episodeNum);

  if (isNaN(episodeNumber)) {
    notFound();
  }

  const story = await prisma.story.findUnique({
    where: { id: storyId },
  });

  if (!story) {
    notFound();
  }

  const progress = await prisma.userProgress.findUnique({
    where: {
      userId_storyId: {
        userId: "demo-user",
        storyId,
      },
    },
  });

  const unlockedUpTo = progress?.unlockedUpTo ?? 2;
  if (episodeNumber > unlockedUpTo) {
    redirect(`/story/${storyId}`);
  }

  const episode = await prisma.episode.findUnique({
    where: {
      storyId_episodeNumber: {
        storyId,
        episodeNumber,
      },
    },
    include: {
      clips: {
        orderBy: { clipNumber: "asc" },
      },
      choices: true,
    },
  });

  if (!episode) {
    notFound();
  }

  let previousChoice = choice || null;
  if (!previousChoice && episodeNumber > 1 && story.type === "INTERACTIVE") {
    const prevEpisode = await prisma.episode.findUnique({
      where: {
        storyId_episodeNumber: {
          storyId,
          episodeNumber: episodeNumber - 1,
        },
      },
    });

    if (prevEpisode) {
      const userChoice = await prisma.userChoice.findUnique({
        where: {
          userId_episodeId: {
            userId: "demo-user",
            episodeId: prevEpisode.id,
          },
        },
      });
      previousChoice = userChoice?.selectedOption || null;
    }
  }

  const episodeChoice = episode.choices.length > 0 ? episode.choices[0] : null;

  return (
    <WatchClient
      storyId={story.id}
      storyTitle={story.title}
      storyType={story.type}
      episodeId={episode.id}
      episodeNumber={episode.episodeNumber}
      episodeTitle={episode.title}
      totalEpisodes={story.totalEpisodes}
      clips={episode.clips}
      choice={episodeChoice}
      previousChoice={previousChoice}
    />
  );
}
