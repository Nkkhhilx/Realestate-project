import Link from "next/link";
import Image from "next/image";
import { requireRole } from "@/lib/auth";
import { getAllInquiries } from "@/lib/db/admin";
import { ArrowLeft, MessageSquare } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  await requireRole(["ADMIN"]);
  const inquiries = await getAllInquiries();

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/admin"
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
            <p className="text-sm font-medium text-velora-accent">Admin Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              Platform Inquiries
            </h1>
            <p className="mt-1 text-sm text-velora-secondary">
              {inquiries.length} total inquiries
            </p>
          </div>
        </div>

        {inquiries.length === 0 ? (
          <div className="mt-12 rounded-lg border border-velora-border bg-velora-card py-16 text-center">
            <MessageSquare size={48} className="mx-auto text-velora-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-velora-primary">
              No inquiries yet
            </h2>
            <p className="mt-2 text-sm text-velora-secondary">
              Inquiries will appear here once users start contacting agents.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {inquiries.map((inquiry) => (
              <details
                key={inquiry.id}
                className="group rounded-lg border border-velora-border bg-velora-card"
              >
                <summary className="cursor-pointer list-none p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      {inquiry.property.images[0] ? (
                        <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-md bg-velora-bg">
                          <Image
                            src={inquiry.property.images[0].url}
                            alt={inquiry.property.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-16 flex-shrink-0 items-center justify-center rounded-md bg-velora-bg text-xs text-velora-secondary">
                          No image
                        </div>
                      )}
                      <div>
                        <Link
                          href={`/listings/${inquiry.property.id}`}
                          className="text-sm font-semibold text-velora-primary hover:text-velora-accent"
                        >
                          {inquiry.property.title}
                        </Link>
                        <p className="text-xs text-velora-secondary">
                          {inquiry.property.city}
                        </p>
                        <p className="mt-1 line-clamp-1 text-sm text-velora-primary">
                          {inquiry.message}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-shrink-0 items-center gap-3 text-xs text-velora-secondary">
                      <span className="hidden sm:inline">
                        {new Intl.DateTimeFormat("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        }).format(inquiry.createdAt)}
                      </span>
                      <svg
                        className="h-4 w-4 transition-transform group-open:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </summary>
                <div className="border-t border-velora-border px-5 py-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                        From
                      </p>
                      <p className="mt-1 text-sm text-velora-primary">
                        {inquiry.user.name || "Unnamed user"}
                      </p>
                      <p className="text-sm text-velora-secondary">
                        {inquiry.user.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                        Contact
                      </p>
                      <p className="mt-1 text-sm text-velora-primary">
                        {inquiry.contactEmail}
                      </p>
                      {inquiry.contactPhone && (
                        <p className="text-sm text-velora-secondary">
                          {inquiry.contactPhone}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Full message
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-velora-primary">
                      {inquiry.message}
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
