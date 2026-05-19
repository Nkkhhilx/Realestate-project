import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { PropertyForm } from "@/components/property-form";
import { createListingAction } from "@/app/actions";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

async function handleCreate(formData: FormData) {
  "use server";
  const result = await createListingAction(formData);
  if (result.error) {
    return result;
  }
  redirect(`/dashboard/agent/edit/${result.propertyId}`);
}

export default async function CreateListingPage() {
  await requireRole(["AGENT", "ADMIN"]);

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/dashboard/agent/listings"
          className="inline-flex items-center gap-2 text-sm font-medium text-velora-secondary transition-colors hover:text-velora-primary"
        >
          <ArrowLeft size={16} />
          Back to listings
        </Link>

        <div className="mt-6">
          <p className="text-sm font-medium text-velora-accent">Agent Dashboard</p>
          <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
            Create Listing
          </h1>
          <p className="mt-2 text-sm text-velora-secondary">
            Fill in the property details below. Your listing will be saved as a draft.
          </p>
        </div>

        <div className="mt-8">
          <PropertyForm
            action={handleCreate}
            submitLabel="Save as draft"
          />
        </div>
      </section>
    </div>
  );
}
