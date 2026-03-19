import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { userId = "demo-user", storyId, paymentType } = body;

  const amount = paymentType === "FULL_ACCESS" ? 300 : 50;

  const payment = await prisma.payment.create({
    data: {
      userId,
      storyId,
      amount,
      paymentType,
      status: "COMPLETED",
    },
  });

  const story = await prisma.story.findUnique({
    where: { id: storyId },
  });

  const unlockedUpTo =
    paymentType === "FULL_ACCESS"
      ? story?.totalEpisodes || 999
      : 7; // Episode pack unlocks 5 more episodes

  await prisma.userProgress.upsert({
    where: {
      userId_storyId: { userId, storyId },
    },
    update: {
      hasPaid: true,
      paymentType,
      unlockedUpTo,
    },
    create: {
      userId,
      storyId,
      hasPaid: true,
      paymentType,
      unlockedUpTo,
      completedEpisodes: 0,
    },
  });

  return NextResponse.json({ payment, unlockedUpTo });
}
