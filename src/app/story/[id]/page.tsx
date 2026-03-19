import { prisma } from "@/lib/db";
import { StoryDetailClient } from "./StoryDetailClient";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function StoryDetailPage({ params }: Props) {
  const { id } = await params;

  const story = await prisma.story.findUnique({
    where: { id },
    include: {
      episodes: {
        orderBy: { episodeNumber: "asc" },
        include: {
          choices: true,
        },
      },
    },
  });

  if (!story) {
    notFound();
  }

  const progress = await prisma.userProgress.findUnique({
    where: {
      userId_storyId: {
        userId: "demo-user",
        storyId: id,
      },
    },
  });

  const relatedStories = await prisma.story.findMany({
    where: {
      genre: story.genre,
      id: { not: story.id },
    },
    take: 6,
    orderBy: { views: "desc" },
  });

  return (
    <StoryDetailClient
      story={story}
      progress={progress}
      relatedStories={relatedStories}
    />
  );
}
