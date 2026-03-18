import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const storyId = searchParams.get("storyId");
  const episodeNumber = parseInt(id);

  if (!storyId || isNaN(episodeNumber)) {
    return NextResponse.json(
      { error: "Missing storyId or invalid episode number" },
      { status: 400 }
    );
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
      story: {
        select: {
          id: true,
          title: true,
          type: true,
          genre: true,
          totalEpisodes: true,
        },
      },
    },
  });

  if (!episode) {
    return NextResponse.json(
      { error: "Episode not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(episode);
}
