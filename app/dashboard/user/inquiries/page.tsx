import Link from "next/link";
import Image from "next/image";
import { requireCurrentDbUser } from "@/lib/auth";
import { getUserInquiries } from "@/lib/db/inquiry";
import { MessageSquare, ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function UserInquiriesPage() {
  const user = await requireCurrentDbUser();
  const inquiries = await getUserInquiries(user.id);

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/user"
          className="inline-flex items-center gap-2 text-sm font-medium text-velora-secondary transition-colors hover:text-velora-primary"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-velora-accent/10 text-velora-accent">
            <MessageSquare size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-velora-accent">Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              Your Inquiries
            </h1>
          </div>
        </div>

        {inquiries.length === 0 ? (
          <div className="mt-12 rounded-lg border border-velora-border bg-velora-card py-16 text-center">
            <MessageSquare size={48} className="mx-auto text-velora-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-velora-primary">
              No inquiries yet
            </h2>
            <p className="mt-2 text-sm text-velora-secondary">
              Browse listings and send inquiries to agents.
            </p>
            <Link
              href="/listings"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-velora-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
            >
              Browse listings
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="rounded-lg border border-velora-border bg-velora-card p-5"
              >
                <div className="flex items-start gap-4">
                  {inquiry.property.images[0] ? (
                    <div className="relative h-16 w-24 overflow-hidden rounded-md bg-velora-bg">
                      <Image
                        src={inquiry.property.images[0].url}
                        alt={inquiry.property.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-24 items-center justify-center rounded-md bg-velora-bg text-xs text-velora-secondary">
                      No image
                    </div>
                  )}
                  <div className="flex-1">
                    <Link
                      href={`/listings/${inquiry.property.id}`}
                      className="text-sm font-semibold text-velora-primary hover:text-velora-accent"
                    >
                      {inquiry.property.title}
                    </Link>
                    <p className="mt-1 text-sm text-velora-secondary">
                      {inquiry.property.city}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-velora-primary">
                      {inquiry.message}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-velora-secondary">
                      <span>{inquiry.contactEmail}</span>
                      {inquiry.contactPhone && <span>{inquiry.contactPhone}</span>}
                      <span>
                        {new Intl.DateTimeFormat("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        }).format(inquiry.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
