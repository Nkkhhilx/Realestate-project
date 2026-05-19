import Link from "next/link";
import Image from "next/image";
import { requireRole } from "@/lib/auth";
import { getAllPropertiesWithStatus } from "@/lib/db/admin";
import { StatusBadge } from "@/components/status-badge";
import { ApprovalActions } from "@/components/approval-actions";
import { ArrowLeft, Workflow } from "lucide-react";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminApprovalsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireRole(["ADMIN"]);
  const params = await searchParams;
  const statusFilter = params.status === "all" ? undefined : params.status;

  const allProperties = await getAllPropertiesWithStatus();
  const properties = statusFilter
    ? allProperties.filter((p) => p.status === statusFilter)
    : allProperties;

  const counts = {
    pending: allProperties.filter((p) => p.status === "PENDING").length,
    approved: allProperties.filter((p) => p.status === "APPROVED").length,
    rejected: allProperties.filter((p) => p.status === "REJECTED").length,
  };

  const tabs = [
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "approved", label: "Approved", count: counts.approved },
    { key: "rejected", label: "Rejected", count: counts.rejected },
    { key: "all", label: "All", count: allProperties.length },
  ];

  const activeTab = statusFilter || "pending";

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
            <Workflow size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-velora-accent">Admin Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              Property Approvals
            </h1>
          </div>
        </div>

        <div className="mt-6 flex gap-2 border-b border-velora-border">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              href={tab.key === "all" ? "/dashboard/admin/approvals" : `/dashboard/admin/approvals?status=${tab.key}`}
              className={cn(
                "relative -mb-px px-4 py-2.5 text-sm font-medium transition-colors",
                activeTab === tab.key
                  ? "border-b-2 border-velora-accent text-velora-primary"
                  : "text-velora-secondary hover:text-velora-primary"
              )}
            >
              {tab.label}
              <span className="ml-1.5 text-xs text-velora-secondary">
                {tab.count}
              </span>
            </Link>
          ))}
        </div>

        {properties.length === 0 ? (
          <div className="mt-12 rounded-lg border border-velora-border bg-velora-card py-16 text-center">
            <Workflow size={48} className="mx-auto text-velora-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-velora-primary">
              No {activeTab === "all" ? "" : activeTab.toLowerCase()} listings
            </h2>
            <p className="mt-2 text-sm text-velora-secondary">
              {activeTab === "pending"
                ? "All submitted listings have been reviewed."
                : "No listings match this filter."}
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-lg border border-velora-border bg-velora-card">
            <table className="w-full min-w-[640px]">
              <thead className="border-b border-velora-border bg-velora-bg">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Property
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary sm:table-cell">
                    Agent
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary md:table-cell">
                    Category
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary lg:table-cell">
                    Price
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Status
                  </th>
                  <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary lg:table-cell">
                    Submitted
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
                    <td className="hidden px-4 py-3 text-sm text-velora-secondary sm:table-cell">
                      {property.agent.name || property.agent.email}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-velora-secondary md:table-cell">
                      {property.category}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-velora-primary lg:table-cell">
                      ${Number(property.price).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={property.status} />
                      {property.status === "REJECTED" && property.rejectionReason && (
                        <p className="mt-1 max-w-[200px] truncate text-xs text-red-500" title={property.rejectionReason}>
                          {property.rejectionReason}
                        </p>
                      )}
                    </td>
                    <td className="hidden px-4 py-3 text-sm text-velora-secondary lg:table-cell">
                      {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }).format(property.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        {property.status === "PENDING" ? (
                          <ApprovalActions propertyId={property.id} />
                        ) : (
                          <span className="text-xs text-velora-secondary">
                            {property.status === "APPROVED" ? "Live" : "Rejected"}
                          </span>
                        )}
                      </div>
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
