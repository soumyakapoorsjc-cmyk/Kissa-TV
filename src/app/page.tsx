import { prisma } from "@/lib/db";
import { HomeClient } from "./HomeClient";

export default async function HomePage() {
  const [featured, interactive, standard, romance, thriller, comedy, drama] =
    await Promise.all([
      prisma.story.findMany({
        where: { featured: true },
        orderBy: { views: "desc" },
      }),
      prisma.story.findMany({
        where: { type: "INTERACTIVE" },
        orderBy: { views: "desc" },
      }),
      prisma.story.findMany({
        where: { type: "STANDARD" },
        orderBy: { views: "desc" },
      }),
      prisma.story.findMany({
        where: { genre: "ROMANCE" },
        orderBy: { views: "desc" },
        take: 6,
      }),
      prisma.story.findMany({
        where: { genre: "THRILLER" },
        orderBy: { views: "desc" },
        take: 6,
      }),
      prisma.story.findMany({
        where: { genre: "COMEDY" },
        orderBy: { views: "desc" },
        take: 6,
      }),
      prisma.story.findMany({
        where: { genre: "DRAMA" },
        orderBy: { views: "desc" },
        take: 6,
      }),
    ]);

  return (
    <HomeClient
      featured={featured}
      interactive={interactive}
      standard={standard}
      romance={romance}
      thriller={thriller}
      comedy={comedy}
      drama={drama}
    />
  );
}
