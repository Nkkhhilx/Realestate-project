import Link from "next/link";
import Image from "next/image";
import { requireRole } from "@/lib/auth";
import { getAgentProperties } from "@/lib/db/property";
import { StatusBadge } from "@/components/status-badge";
import { ListingActions } from "@/components/listing-actions";
import { Plus, ArrowLeft, Home } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My Listings",
  description: "View and manage all your property listings.",
};

export default async function AgentListingsPage() {
  const user = await requireRole(["AGENT", "ADMIN"]);
  const properties = await getAgentProperties(user.id);

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard/agent"
              className="inline-flex items-center gap-2 text-sm font-medium text-velora-secondary transition-colors hover:text-velora-primary"
            >
              <ArrowLeft size={16} />
              Back
            </Link>
            <div>
              <p className="text-sm font-medium text-velora-accent">Agent Dashboard</p>
              <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
                My Listings
              </h1>
            </div>
          </div>
          <Link
            href="/dashboard/agent/create"
            className="inline-flex items-center gap-2 rounded-md bg-velora-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
          >
            <Plus size={16} />
            Create listing
          </Link>
        </div>

        {properties.length === 0 ? (
          <div className="mt-12 rounded-lg border border-velora-border bg-velora-card py-16 text-center">
            <Home size={48} className="mx-auto text-velora-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-velora-primary">
              No listings yet
            </h2>
            <p className="mt-2 text-sm text-velora-secondary">
              Create your first property listing to get started.
            </p>
            <Link
              href="/dashboard/agent/create"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-velora-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
            >
              <Plus size={16} />
              Create listing
            </Link>
          </div>
        ) : (
          <div className="mt-8 overflow-x-auto rounded-lg border border-velora-border bg-velora-card">
            <table className="w-full min-w-[640px]">
              <thead className="border-b border-velora-border bg-velora-bg">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Property
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Status
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary sm:table-cell">
                    Price
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary sm:table-cell">
                    Inquiries
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary lg:table-cell">
                    Created
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-velora-border">
                {properties.map((property) => (
                  <tr key={property.id} className="hover:bg-velora-bg/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {property.images[0] ? (
                          <div className="relative h-12 w-16 flex-shrink-0 overflow-hidden rounded-md bg-velora-bg">
                            <Image
                              src={property.images[0].url}
                              alt={property.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-16 flex-shrink-0 items-center justify-center rounded-md bg-velora-bg text-xs text-velora-secondary">
                            No image
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-velora-primary">
                            {property.title}
                          </p>
                          <p className="truncate text-xs text-velora-secondary">
                            {property.city}, {property.state}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={property.status} />
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-velora-primary sm:table-cell">
                      ${Number(property.price).toLocaleString()}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-velora-secondary sm:table-cell">
                      {property._count.inquiries}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-velora-secondary lg:table-cell">
                      {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }).format(property.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <ListingActions
                        propertyId={property.id}
                        status={property.status}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
