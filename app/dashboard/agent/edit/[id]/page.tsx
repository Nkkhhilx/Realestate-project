import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { getAgentPropertyById } from "@/lib/db/property";
import { EditPropertyForm } from "@/components/edit-property-form";
import { submitForReviewAction } from "@/app/actions";
import { ArrowLeft, Send } from "lucide-react";

export const dynamic = "force-dynamic";

type PageParams = {
  id: string;
};

async function handleSubmitForReview(id: string) {
  "use server";
  await submitForReviewAction(id);
  redirect("/dashboard/agent/listings");
}

export default async function EditListingPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const user = await requireRole(["AGENT", "ADMIN"]);
  const { id } = await params;
  const property = await getAgentPropertyById(id, user.id);

  if (!property) {
    notFound();
  }

  const details = property.details;
  const initialData = {
    id: property.id,
    title: property.title,
    description: property.description,
    category: property.category,
    price: String(property.price),
    address: property.address,
    city: property.city,
    state: property.state,
    zip: property.zip,
    residential: details?.residential
      ? {
          beds: String(details.residential.beds),
          baths: String(details.residential.baths),
          sqft: String(details.residential.sqft),
          yearBuilt: details.residential.yearBuilt ? String(details.residential.yearBuilt) : undefined,
          lotSize: details.residential.lotSize ? String(details.residential.lotSize) : undefined,
          propertyType: details.residential.propertyType,
        }
      : undefined,
    commercial: details?.commercial
      ? {
          sqft: String(details.commercial.sqft),
          leaseType: details.commercial.leaseType,
          zoning: details.commercial.zoning || undefined,
          parkingSpaces: details.commercial.parkingSpaces ? String(details.commercial.parkingSpaces) : undefined,
          yearBuilt: details.commercial.yearBuilt ? String(details.commercial.yearBuilt) : undefined,
        }
      : undefined,
    rental: details?.rental
      ? {
          monthlyRent: String(details.rental.monthlyRent),
          deposit: String(details.rental.deposit),
          leaseDuration: String(details.rental.leaseDuration),
          furnished: details.rental.furnished,
          availableFrom: details.rental.availableFrom.toISOString().split("T")[0],
          propertyType: details.rental.propertyType,
        }
      : undefined,
    images: property.images.map((img) => ({
      url: img.url,
      cloudinaryPublicId: img.cloudinaryPublicId,
      isPrimary: img.isPrimary,
      order: img.order,
    })),
  };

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

        <div className="mt-6 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-velora-accent">Agent Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              Edit Listing
            </h1>
            <p className="mt-2 text-sm text-velora-secondary">
              Update your property details and images.
            </p>
          </div>
          {(property.status === "DRAFT" || property.status === "REJECTED") && (
            <form action={handleSubmitForReview.bind(null, property.id)}>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-velora-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-accent/90"
              >
                <Send size={16} />
                Submit for review
              </button>
            </form>
          )}
        </div>

        <div className="mt-8">
          <EditPropertyForm propertyId={property.id} initialData={initialData} />
        </div>
      </section>
    </div>
  );
}
