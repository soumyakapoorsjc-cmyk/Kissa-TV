import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const story = await prisma.story.findUnique({
    where: { id },
    include: {
      episodes: {
        orderBy: { episodeNumber: "asc" },
        include: {
          choices: true,
          _count: { select: { clips: true } },
        },
      },
    },
  });

  if (!story) {
    return NextResponse.json({ error: "Story not found" }, { status: 404 });
  }

  await prisma.story.update({
    where: { id },
    data: { views: { increment: 1 } },
  });

  return NextResponse.json(story);
}
