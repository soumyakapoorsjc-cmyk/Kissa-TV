import { prisma } from "@/lib/db";
import { ProfileClient } from "./ProfileClient";

export default async function ProfilePage() {
  const user = await prisma.user.findUnique({
    where: { id: "demo-user" },
  });

  const progress = await prisma.userProgress.findMany({
    where: { userId: "demo-user" },
    include: {
      story: true,
    },
    orderBy: { updatedAt: "desc" },
  });

  const payments = await prisma.payment.findMany({
    where: { userId: "demo-user", status: "COMPLETED" },
    include: { story: true },
    orderBy: { createdAt: "desc" },
  });

  const totalChoices = await prisma.userChoice.count({
    where: { userId: "demo-user" },
  });

  return (
    <ProfileClient
      user={user}
      progress={progress}
      payments={payments}
      totalChoices={totalChoices}
    />
  );
}
