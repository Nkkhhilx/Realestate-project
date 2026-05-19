import Link from "next/link";
import { requireCurrentDbUser } from "@/lib/auth";
import { ProfileForm } from "@/components/profile-form";
import { User, ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function UserProfilePage() {
  const user = await requireCurrentDbUser();

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/user"
          className="inline-flex items-center gap-2 text-sm font-medium text-velora-secondary transition-colors hover:text-velora-primary"
        >
          <ArrowLeft size={16} />
          Back to dashboard
        </Link>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-velora-accent/10 text-velora-accent">
            <User size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-velora-accent">Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              Profile Settings
            </h1>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-velora-border bg-velora-card p-6">
          <ProfileForm
            initialName={user.name ?? ""}
            initialEmail={user.email}
            initialAvatar={user.avatar ?? ""}
          />
        </div>
      </section>
    </div>
  );
}
