import Link from "next/link";
import { ShieldCheck, UserCog, Workflow, MessageSquare } from "lucide-react";
import { requireRole } from "@/lib/auth";
import { getPlatformStats } from "@/lib/db/admin";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Manage approvals, user roles, and monitor platform activity.",
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const user = await requireRole(["ADMIN"]);
  const stats = await getPlatformStats();

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-velora-accent">Admin dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-velora-primary">
          Platform controls{user.name ? `, ${user.name}` : ""}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-velora-secondary">
          Manage approvals, user roles, and monitor platform activity.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total users" value={stats.totalUsers} />
          <StatCard label="Total listings" value={stats.totalListings} />
          <StatCard label="Pending approvals" value={stats.pendingCount} />
          <StatCard label="Total inquiries" value={stats.totalInquiries} />
        </div>

        {stats.pendingCount > 0 && (
          <div className="mt-6 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-5">
            <h3 className="text-sm font-semibold text-yellow-600">
              {stats.pendingCount} listing{stats.pendingCount > 1 ? "s" : ""} awaiting review
            </h3>
            <p className="mt-1 text-sm text-velora-secondary">
              Submitted properties need your approval before going live.
            </p>
            <Link
              href="/dashboard/admin/approvals"
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-yellow-600 hover:text-yellow-500"
            >
              Review pending listings &rarr;
            </Link>
          </div>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <AdminCard
            href="/dashboard/admin/approvals"
            icon={Workflow}
            title="Approvals"
            description="Review and approve or reject submitted property listings."
            badge={stats.pendingCount > 0 ? stats.pendingCount : undefined}
          />
          <AdminCard
            href="/dashboard/admin/users"
            icon={UserCog}
            title="User roles"
            description="Manage user accounts and promote users to agents or admins."
          />
          <AdminCard
            href="/dashboard/admin/inquiries"
            icon={MessageSquare}
            title="Inquiries"
            description="View all inquiries sent across the platform."
          />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-velora-border bg-velora-card p-5">
            <p className="text-sm text-velora-secondary">Approved</p>
            <p className="mt-1 text-2xl font-semibold text-green-600">{stats.approvedCount}</p>
          </div>
          <div className="rounded-lg border border-velora-border bg-velora-card p-5">
            <p className="text-sm text-velora-secondary">Rejected</p>
            <p className="mt-1 text-2xl font-semibold text-red-600">{stats.rejectedCount}</p>
          </div>
          <div className="rounded-lg border border-velora-border bg-velora-card p-5">
            <p className="text-sm text-velora-secondary">Draft</p>
            <p className="mt-1 text-2xl font-semibold text-gray-500">{stats.draftCount}</p>
          </div>
        </div>

        <div className="mt-8">
          <Link
            href="/listings"
            className="inline-flex items-center gap-2 rounded-lg border border-velora-border bg-velora-card px-5 py-3 text-sm font-medium text-velora-primary transition-colors hover:border-velora-accent"
          >
            <ShieldCheck size={16} />
            View public catalog
          </Link>
        </div>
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

function AdminCard({
  href,
  icon: Icon,
  title,
  description,
  badge,
}: {
  href: string;
  icon: typeof Workflow;
  title: string;
  description: string;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      className="relative rounded-lg border border-velora-border bg-velora-card p-5 transition-colors hover:border-velora-accent"
    >
      {badge && (
        <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-velora-accent text-xs font-semibold text-white">
          {badge}
        </span>
      )}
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
