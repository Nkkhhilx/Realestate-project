import { prisma } from "@/lib/prisma";
import type { Role } from "@/lib/generated/prisma/enums";

export async function getUserByClerkId(clerkId: string) {
  return prisma.user.findUnique({
    where: { clerkId },
  });
}

export async function syncUser(data: { clerkId: string; email: string; name?: string; avatar?: string }) {
  const existing = await getUserByClerkId(data.clerkId);

  if (existing) {
    return prisma.user.update({
      where: { id: existing.id },
      data: {
        email: data.email,
        ...(data.name !== undefined && { name: data.name }),
        ...(data.avatar !== undefined && { avatar: data.avatar }),
      },
    });
  }

  const userCount = await prisma.user.count();
  const role: Role = userCount === 0 ? "ADMIN" : "USER";

  return prisma.user.create({
    data: {
      clerkId: data.clerkId,
      email: data.email,
      name: data.name,
      avatar: data.avatar,
      role,
    },
  });
}

export async function deleteUserByClerkId(clerkId: string) {
  return prisma.user.delete({
    where: { clerkId },
  });
}

export async function getUserRole(clerkId: string): Promise<Role | null> {
  const user = await getUserByClerkId(clerkId);
  return user?.role ?? null;
}
