import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import type { Role } from "@/lib/generated/prisma/enums";
import { getUserByClerkId, syncUser } from "@/lib/db/user";

function formatName(firstName?: string | null, lastName?: string | null) {
  return [firstName, lastName].filter(Boolean).join(" ") || null;
}

export async function getCurrentDbUser() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  const existingUser = await getUserByClerkId(userId);

  if (existingUser) {
    return existingUser;
  }

  const clerkUser = await currentUser();
  const email = clerkUser?.primaryEmailAddress?.emailAddress;

  if (!clerkUser || !email) {
    return null;
  }

  return syncUser({
    clerkId: clerkUser.id,
    email,
    name: formatName(clerkUser.firstName, clerkUser.lastName) ?? undefined,
    avatar: clerkUser.imageUrl,
  });
}

export async function requireCurrentDbUser() {
  const user = await getCurrentDbUser();

  if (!user) {
    redirect("/sign-in");
  }

  return user;
}

export async function requireRole(roles: Role[]) {
  const user = await requireCurrentDbUser();

  if (!roles.includes(user.role)) {
    redirect("/");
  }

  return user;
}
