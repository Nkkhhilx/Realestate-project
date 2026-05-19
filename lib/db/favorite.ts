import { prisma } from "@/lib/prisma";

export async function getUserFavorites(userId: string) {
  return prisma.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      property: {
        include: {
          images: { orderBy: { order: "asc" }, take: 1 },
          details: {
            include: {
              residential: true,
              commercial: true,
              rental: true,
            },
          },
        },
      },
    },
  });
}

export async function isFavorite(userId: string, propertyId: string) {
  const fav = await prisma.favorite.findUnique({
    where: {
      userId_propertyId: { userId, propertyId },
    },
  });
  return !!fav;
}

export async function toggleFavorite(userId: string, propertyId: string) {
  const existing = await prisma.favorite.findUnique({
    where: {
      userId_propertyId: { userId, propertyId },
    },
  });

  if (existing) {
    await prisma.favorite.delete({
      where: { id: existing.id },
    });
    return false;
  }

  await prisma.favorite.create({
    data: { userId, propertyId },
  });
  return true;
}
