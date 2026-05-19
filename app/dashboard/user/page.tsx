import Link from "next/link";
import { Heart, Home, MessageSquare, User } from "lucide-react";
import { requireCurrentDbUser } from "@/lib/auth";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your saved homes, inquiries, and profile settings.",
};

export default async function UserDashboardPage() {
  const user = await requireCurrentDbUser();

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-velora-accent">Dashboard</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-velora-primary">
          Welcome{user.name ? `, ${user.name}` : ""}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-velora-secondary">
          Manage your saved homes, inquiries, and profile settings.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <DashboardCard
            href="/listings"
            icon={Home}
            title="Browse listings"
            description="Continue exploring approved residential, commercial, and rental properties."
          />
          <DashboardCard
            href="/favorites"
            icon={Heart}
            title="Favorites"
            description="View all your saved properties and manage your shortlist."
          />
          <DashboardCard
            href="/dashboard/user/inquiries"
            icon={MessageSquare}
            title="Inquiries"
            description="Track messages sent to agents and view inquiry history."
          />
          <DashboardCard
            href="/dashboard/user/profile"
            icon={User}
            title="Profile"
            description="Update your name, avatar, and account preferences."
          />
        </div>
      </section>
    </div>
  );
}

function DashboardCard({
  href,
  icon: Icon,
  title,
  description,
}: {
  href: string;
  icon: typeof Home;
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
