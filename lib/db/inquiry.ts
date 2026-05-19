import { prisma } from "@/lib/prisma";

export async function createInquiry(data: {
  userId: string;
  propertyId: string;
  message: string;
  contactEmail: string;
  contactPhone?: string;
}) {
  return prisma.inquiry.create({
    data,
  });
}

export async function getUserInquiries(userId: string) {
  return prisma.inquiry.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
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

export async function getAgentInquiries(agentId: string) {
  return prisma.inquiry.findMany({
    where: {
      property: { agentId },
    },
    orderBy: { createdAt: "desc" },
    include: {
      user: { select: { name: true, email: true } },
      property: { select: { id: true, title: true, city: true } },
    },
  });
}
