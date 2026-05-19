import Link from "next/link";
import Image from "next/image";
import { requireRole } from "@/lib/auth";
import { getAllUsers } from "@/lib/db/admin";
import { RoleDropdown } from "@/components/role-dropdown";
import { ArrowLeft, UserCog } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const admin = await requireRole(["ADMIN"]);
  const users = await getAllUsers();

  const counts = {
    all: users.length,
    user: users.filter((u) => u.role === "USER").length,
    agent: users.filter((u) => u.role === "AGENT").length,
    admin: users.filter((u) => u.role === "ADMIN").length,
  };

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
            <UserCog size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-velora-accent">Admin Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              User Management
            </h1>
          </div>
        </div>

        <div className="mt-6 flex gap-4 text-sm text-velora-secondary">
          <span><strong className="text-velora-primary">{counts.all}</strong> total</span>
          <span><strong className="text-velora-primary">{counts.user}</strong> users</span>
          <span><strong className="text-velora-primary">{counts.agent}</strong> agents</span>
          <span><strong className="text-velora-primary">{counts.admin}</strong> admins</span>
        </div>

        <div className="mt-6 overflow-x-auto rounded-lg border border-velora-border bg-velora-card">
          <table className="w-full min-w-[640px]">
            <thead className="border-b border-velora-border bg-velora-bg">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary">
                  User
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary sm:table-cell">
                  Role
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary md:table-cell">
                  Properties
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary md:table-cell">
                  Inquiries
                </th>
                <th className="hidden px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-velora-secondary lg:table-cell">
                  Joined
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-velora-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-velora-bg/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.avatar ? (
                        <Image
                          src={user.avatar}
                          alt={user.name || ""}
                          width={32}
                          height={32}
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-velora-primary text-xs font-semibold text-white">
                          {(user.name || user.email).charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-velora-primary">
                          {user.name || "Unnamed user"}
                        </p>
                        <p className="truncate text-xs text-velora-secondary">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <RoleDropdown
                      userId={user.id}
                      currentRole={user.role}
                      isCurrentUser={user.id === admin.id}
                    />
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-velora-secondary md:table-cell">
                    {user._count.properties}
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-velora-secondary md:table-cell">
                    {user._count.inquiries}
                  </td>
                  <td className="hidden px-4 py-3 text-sm text-velora-secondary lg:table-cell">
                    {new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }).format(user.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
