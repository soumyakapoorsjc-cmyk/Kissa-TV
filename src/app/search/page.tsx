import { prisma } from "@/lib/db";
import { SearchClient } from "./SearchClient";

export default async function SearchPage() {
  const trendingStories = await prisma.story.findMany({
    orderBy: { views: "desc" },
    take: 6,
  });

  return <SearchClient trendingStories={trendingStories} />;
}
