import Link from "next/link";
import { Building2, ClipboardList, Plus } from "lucide-react";
import { requireRole } from "@/lib/auth";
import { getAgentProperties } from "@/lib/db/property";
import { getAgentInquiries } from "@/lib/db/inquiry";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agent Dashboard",
  description: "Manage your property listings and track inquiries.",
};

export const dynamic = "force-dynamic";

export default async function AgentDashboardPage() {
  const user = await requireRole(["AGENT", "ADMIN"]);
  const properties = await getAgentProperties(user.id);
  const inquiries = await getAgentInquiries(user.id);

  const stats = {
    total: properties.length,
    draft: properties.filter((p) => p.status === "DRAFT").length,
    pending: properties.filter((p) => p.status === "PENDING").length,
    approved: properties.filter((p) => p.status === "APPROVED").length,
    rejected: properties.filter((p) => p.status === "REJECTED").length,
    inquiries: inquiries.length,
  };

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-velora-accent">Agent dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-velora-primary">
          Manage your listings{user.name ? `, ${user.name}` : ""}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-velora-secondary">
          Create, edit, and manage your property listings. Track inquiries and monitor approval status.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total listings" value={stats.total} />
          <StatCard label="Draft" value={stats.draft} />
          <StatCard label="Pending review" value={stats.pending} />
          <StatCard label="Approved" value={stats.approved} />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <AgentCard
            href="/dashboard/agent/create"
            icon={Plus}
            title="Create listing"
            description="Add a new property listing with details and images."
          />
          <AgentCard
            href="/dashboard/agent/listings"
            icon={ClipboardList}
            title="My listings"
            description="Review and manage all your properties across every status."
          />
          <AgentCard
            href="/listings"
            icon={Building2}
            title="Public listings"
            description="See how approved listings appear to buyers and renters."
          />
        </div>

        {stats.rejected > 0 && (
          <div className="mt-8 rounded-lg border border-red-500/20 bg-red-500/5 p-5">
            <h3 className="text-sm font-semibold text-red-500">
              {stats.rejected} listing{stats.rejected > 1 ? "s" : ""} need{stats.rejected === 1 ? "s" : ""} attention
            </h3>
            <p className="mt-1 text-sm text-velora-secondary">
              Some of your listings were rejected. Review and resubmit them.
            </p>
            <Link
              href="/dashboard/agent/listings"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-red-500 hover:text-red-400"
            >
              View rejected listings &rarr;
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-velora-border bg-velora-card p-5">
      <p className="text-sm text-velora-secondary">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-velora-primary">{value}</p>
    </div>
  );
}

function AgentCard({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: typeof Plus;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-lg border border-velora-border bg-velora-card p-5 transition-colors hover:border-velora-accent"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-velora-bg text-velora-accent">
        <Icon size={18} />
      </div>
      <h2 className="mt-4 text-base font-semibold text-velora-primary">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-velora-secondary">
        {description}
      </p>
    </Link>
  );
}
