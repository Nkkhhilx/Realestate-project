import { prisma } from "@/lib/prisma";
import type { Role } from "@/lib/generated/prisma/enums";

export async function getPendingProperties() {
  return prisma.property.findMany({
    where: { status: "PENDING" },
    orderBy: { createdAt: "desc" },
    include: {
      images: { orderBy: { order: "asc" }, take: 1 },
      agent: { select: { id: true, name: true, email: true } },
      details: {
        include: {
          residential: true,
          commercial: true,
          rental: true,
        },
      },
    },
  });
}

export async function getAllPropertiesWithStatus() {
  return prisma.property.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      images: { orderBy: { order: "asc" }, take: 1 },
      agent: { select: { id: true, name: true, email: true } },
    },
  });
}

export async function approveProperty(id: string) {
  return prisma.property.update({
    where: { id, status: "PENDING" },
    data: { status: "APPROVED" },
  });
}

export async function rejectProperty(id: string, reason: string) {
  return prisma.property.update({
    where: { id, status: "PENDING" },
    data: { status: "REJECTED", rejectionReason: reason },
  });
}

export async function getAllUsers() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { properties: true, inquiries: true, favorites: true },
      },
    },
  });

  return users;
}

export async function updateUserRole(
  userId: string,
  role: Role,
  currentUserId: string
) {
  if (userId === currentUserId) {
    throw new Error("You cannot change your own role");
  }

  return prisma.user.update({
    where: { id: userId },
    data: { role },
  });
}

export async function getPlatformStats() {
  const [
    totalUsers,
    totalAgents,
    totalListings,
    pendingCount,
    approvedCount,
    rejectedCount,
    draftCount,
    totalInquiries,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { role: "AGENT" } }),
    prisma.property.count(),
    prisma.property.count({ where: { status: "PENDING" } }),
    prisma.property.count({ where: { status: "APPROVED" } }),
    prisma.property.count({ where: { status: "REJECTED" } }),
    prisma.property.count({ where: { status: "DRAFT" } }),
    prisma.inquiry.count(),
  ]);

  return {
    totalUsers,
    totalAgents,
    totalListings,
    pendingCount,
    approvedCount,
    rejectedCount,
    draftCount,
    totalInquiries,
  };
}

export async function getAllInquiries() {
  return prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { id: true, name: true, email: true } },
      property: {
        select: {
          id: true,
          title: true,
          city: true,
          images: { orderBy: { order: "asc" }, take: 1 },
        },
      },
    },
  });
}
