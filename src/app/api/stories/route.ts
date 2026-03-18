import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get("genre");
  const type = searchParams.get("type");
  const featured = searchParams.get("featured");
  const search = searchParams.get("search");

  const where: Record<string, unknown> = {};

  if (genre && genre !== "ALL") {
    where.genre = genre;
  }
  if (type) {
    where.type = type;
  }
  if (featured === "true") {
    where.featured = true;
  }
  if (search) {
    where.OR = [
      { title: { contains: search } },
      { description: { contains: search } },
    ];
  }

  const stories = await prisma.story.findMany({
    where,
    orderBy: [{ featured: "desc" }, { views: "desc" }],
    include: {
      _count: {
        select: { episodes: true },
      },
    },
  });

  return NextResponse.json(stories);
}
