import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId") || "demo-user";
  const episodeId = searchParams.get("episodeId");

  if (!episodeId) {
    return NextResponse.json(
      { error: "Missing episodeId" },
      { status: 400 }
    );
  }

  const choice = await prisma.userChoice.findUnique({
    where: {
      userId_episodeId: { userId, episodeId },
    },
  });

  return NextResponse.json(choice);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { userId = "demo-user", episodeId, choiceId, selectedOption } = body;

  const userChoice = await prisma.userChoice.upsert({
    where: {
      userId_episodeId: { userId, episodeId },
    },
    update: {
      selectedOption,
    },
    create: {
      userId,
      episodeId,
      choiceId,
      selectedOption,
    },
  });

  return NextResponse.json(userChoice);
}
