import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") || "demo-user";
  const storyId = searchParams.get("storyId");

  if (storyId) {
    const progress = await prisma.userProgress.findUnique({
      where: {
        userId_storyId: { userId, storyId },
      },
    });
    return NextResponse.json(progress || { completedEpisodes: 0, unlockedUpTo: 2, hasPaid: false });
  }

  const progress = await prisma.userProgress.findMany({
    where: { userId },
    include: {
      story: true,
    },
  });

  return NextResponse.json(progress);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { userId = "demo-user", storyId, episodeNumber } = body;

  const progress = await prisma.userProgress.upsert({
    where: {
      userId_storyId: { userId, storyId },
    },
    update: {
      completedEpisodes: episodeNumber,
    },
    create: {
      userId,
      storyId,
      completedEpisodes: episodeNumber,
      unlockedUpTo: 2,
    },
  });

  return NextResponse.json(progress);
}
