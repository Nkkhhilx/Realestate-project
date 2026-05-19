import { verifyWebhook } from "@clerk/backend/webhooks";
import type { UserJSON } from "@clerk/nextjs/server";
import { deleteUserByClerkId, syncUser } from "@/lib/db/user";
import { env } from "@/lib/env";

function getPrimaryEmail(user: UserJSON) {
  const primaryEmail = user.email_addresses.find(
    (email) => email.id === user.primary_email_address_id
  );

  return primaryEmail?.email_address ?? user.email_addresses[0]?.email_address;
}

function getDisplayName(user: UserJSON) {
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ");
  return name || user.username || null;
}

export async function POST(request: Request) {
  let event: Awaited<ReturnType<typeof verifyWebhook>>;

  try {
    event = await verifyWebhook(
      request,
      env.CLERK_WEBHOOK_SIGNING_SECRET
        ? { signingSecret: env.CLERK_WEBHOOK_SIGNING_SECRET }
        : undefined
    );
  } catch {
    return Response.json(
      { error: "Webhook verification failed" },
      { status: 400 }
    );
  }

  switch (event.type) {
    case "user.created":
    case "user.updated": {
      const email = getPrimaryEmail(event.data);

      if (!email) {
        return Response.json(
          { error: "Clerk user does not have an email address" },
          { status: 422 }
        );
      }

      await syncUser({
        clerkId: event.data.id,
        email,
        name: getDisplayName(event.data) ?? undefined,
        avatar: event.data.image_url,
      });

      break;
    }

    case "user.deleted": {
      if (event.data.id) {
        await deleteUserByClerkId(event.data.id);
      }

      break;
    }

    default:
      break;
  }

  return Response.json({ received: true });
}
