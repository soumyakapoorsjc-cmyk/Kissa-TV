import { prisma } from "@/lib/db";
import { ExploreClient } from "./ExploreClient";

interface Props {
  searchParams: Promise<{ genre?: string; type?: string }>;
}

export default async function ExplorePage({ searchParams }: Props) {
  const { genre, type } = await searchParams;

  const stories = await prisma.story.findMany({
    orderBy: [{ views: "desc" }],
  });

  return (
    <ExploreClient
      stories={stories}
      initialGenre={genre || "ALL"}
      initialType={type || "ALL"}
    />
  );
}
