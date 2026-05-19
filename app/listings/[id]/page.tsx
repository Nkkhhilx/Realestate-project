import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  Bed,
  Building2,
  CalendarDays,
  Home,
  Key,
  Mail,
  MapPin,
  Phone,
  Ruler,
  Square,
} from "lucide-react";
import { getProperties, getPropertyById } from "@/lib/db/property";
import { isFavorite } from "@/lib/db/favorite";
import { PropertyCard } from "@/components/property-card";
import { FavoriteButton } from "@/components/favorite-button";
import { InquiryForm } from "@/components/inquiry-form";
import { auth } from "@clerk/nextjs/server";
import { getUserByClerkId } from "@/lib/db/user";

export const dynamic = 'force-dynamic';

type Property = NonNullable<Awaited<ReturnType<typeof getPropertyById>>>;
type RelatedProperty = Awaited<ReturnType<typeof getProperties>>[number];

const categoryLabels = {
  RESIDENTIAL: "Residential",
  COMMERCIAL: "Commercial",
  RENTAL: "Rental",
};

const categoryIcons = {
  RESIDENTIAL: Home,
  COMMERCIAL: Building2,
  RENTAL: Key,
};

type PageParams = {
  id: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property || property.status !== "APPROVED") {
    return {
      title: "Listing not found",
    };
  }

  return {
    title: property.title,
    description: property.description,
  };
}

function formatCurrency(value: number, suffix = "") {
  return `$${value.toLocaleString()}${suffix}`;
}

function formatEnum(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(value);
}

function getDisplayPrice(property: Property) {
  if (property.category === "RENTAL" && property.details?.rental) {
    return formatCurrency(Number(property.details.rental.monthlyRent), "/mo");
  }

  return formatCurrency(Number(property.price));
}

function getPropertyDetails(details: RelatedProperty["details"]) {
  if (!details) return undefined;

  return {
    residential: details.residential
      ? {
          beds: details.residential.beds,
          baths: details.residential.baths,
          sqft: details.residential.sqft,
        }
      : null,
    commercial: details.commercial ? { sqft: details.commercial.sqft } : null,
    rental: details.rental
      ? {
          monthlyRent: Number(details.rental.monthlyRent),
          propertyType: details.rental.propertyType,
        }
      : null,
  };
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Bed;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-velora-border bg-velora-card p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-velora-bg text-velora-accent">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wide text-velora-secondary">
          {label}
        </p>
        <p className="mt-1 text-sm font-semibold text-velora-primary">{value}</p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value?: string | number | null }) {
  if (value === undefined || value === null || value === "") return null;

  return (
    <div className="flex items-center justify-between gap-4 border-b border-velora-border py-3 last:border-b-0">
      <span className="text-sm text-velora-secondary">{label}</span>
      <span className="text-right text-sm font-medium text-velora-primary">
        {value}
      </span>
    </div>
  );
}

function PropertyStats({ property }: { property: Property }) {
  const residential = property.details?.residential;
  const commercial = property.details?.commercial;
  const rental = property.details?.rental;

  if (residential) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat icon={Bed} label="Beds" value={`${residential.beds}`} />
        <Stat icon={Bath} label="Baths" value={`${residential.baths}`} />
        <Stat
          icon={Square}
          label="Size"
          value={`${residential.sqft.toLocaleString()} sqft`}
        />
      </div>
    );
  }

  if (commercial) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat
          icon={Square}
          label="Space"
          value={`${commercial.sqft.toLocaleString()} sqft`}
        />
        <Stat
          icon={Building2}
          label="Lease"
          value={formatEnum(commercial.leaseType)}
        />
        <Stat
          icon={Ruler}
          label="Parking"
          value={`${commercial.parkingSpaces ?? 0} spaces`}
        />
      </div>
    );
  }

  if (rental) {
    return (
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat icon={Key} label="Type" value={rental.propertyType} />
        <Stat
          icon={CalendarDays}
          label="Available"
          value={formatDate(rental.availableFrom)}
        />
        <Stat
          icon={Home}
          label="Furnished"
          value={formatEnum(rental.furnished)}
        />
      </div>
    );
  }

  return null;
}

function PropertyDetailsTable({ property }: { property: Property }) {
  const residential = property.details?.residential;
  const commercial = property.details?.commercial;
  const rental = property.details?.rental;

  return (
    <div className="rounded-lg border border-velora-border bg-velora-card p-5">
      <h2 className="text-lg font-semibold text-velora-primary">
        Property details
      </h2>
      <div className="mt-3">
        <DetailRow label="Category" value={categoryLabels[property.category]} />
        <DetailRow label="Address" value={property.address} />
        <DetailRow
          label="Location"
          value={`${property.city}, ${property.state} ${property.zip}`}
        />

        {residential && (
          <>
            <DetailRow
              label="Property type"
              value={formatEnum(residential.propertyType)}
            />
            <DetailRow label="Year built" value={residential.yearBuilt} />
            <DetailRow
              label="Lot size"
              value={
                residential.lotSize
                  ? `${residential.lotSize.toLocaleString()} sqft`
                  : null
              }
            />
          </>
        )}

        {commercial && (
          <>
            <DetailRow label="Zoning" value={commercial.zoning} />
            <DetailRow
              label="Lease type"
              value={formatEnum(commercial.leaseType)}
            />
            <DetailRow label="Year built" value={commercial.yearBuilt} />
          </>
        )}

        {rental && (
          <>
            <DetailRow label="Deposit" value={formatCurrency(Number(rental.deposit))} />
            <DetailRow
              label="Lease duration"
              value={`${rental.leaseDuration} months`}
            />
            <DetailRow
              label="Available from"
              value={formatDate(rental.availableFrom)}
            />
          </>
        )}
      </div>
    </div>
  );
}

function ImageGallery({ property }: { property: Property }) {
  const [primaryImage, ...secondaryImages] = property.images;

  if (!primaryImage) {
    return (
      <div className="flex aspect-[16/8] items-center justify-center rounded-lg border border-dashed border-velora-border bg-velora-card text-sm text-velora-secondary">
        No images available
      </div>
    );
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-velora-card">
        <Image
          src={primaryImage.url}
          alt={property.title}
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        {secondaryImages.slice(0, 2).map((image, index) => (
          <div
            key={image.id}
            className="relative aspect-[16/10] overflow-hidden rounded-lg bg-velora-card"
          >
            <Image
              src={image.url}
              alt={`${property.title} image ${index + 2}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
        {secondaryImages.length === 0 && (
          <div className="hidden rounded-lg border border-dashed border-velora-border bg-velora-card lg:block" />
        )}
      </div>
    </div>
  );
}

async function AgentPanel({ property }: { property: Property }) {
  const agentName = property.agent.name ?? "Velora agent";
  const agentEmail = property.agent.email;

  const { userId } = await auth();
  const isSignedIn = !!userId;

  return (
    <aside className="rounded-lg border border-velora-border bg-velora-card p-5 lg:sticky lg:top-24">
      <p className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
        Listed by
      </p>
      <div className="mt-3 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-md bg-velora-primary text-sm font-semibold text-white">
          {agentName.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-velora-primary">{agentName}</p>
          <p className="text-sm text-velora-secondary">Property specialist</p>
        </div>
      </div>

      {isSignedIn ? (
        <InquiryForm
          propertyId={property.id}
          agentEmail={agentEmail}
          propertyTitle={property.title}
        />
      ) : (
        <div className="mt-5 space-y-3">
          <a
            href={`mailto:${agentEmail}?subject=${encodeURIComponent(`Inquiry about ${property.title}`)}`}
            className="flex h-10 items-center justify-center gap-2 rounded-md bg-velora-primary px-4 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
          >
            <Mail size={16} />
            Email agent
          </a>
          <a
            href="tel:+15550000000"
            className="flex h-10 items-center justify-center gap-2 rounded-md border border-velora-border px-4 text-sm font-medium text-velora-primary transition-colors hover:border-velora-accent"
          >
            <Phone size={16} />
            Call office
          </a>
          <div className="rounded-md bg-velora-bg p-4">
            <p className="text-sm font-medium text-velora-primary">
              Sign in to send an inquiry
            </p>
            <p className="mt-1 text-sm leading-6 text-velora-secondary">
              Create an account to message agents and track your inquiries.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property || property.status !== "APPROVED") {
    notFound();
  }

  const { userId } = await auth();
  let isFavorited = false;
  if (userId) {
    const dbUser = await getUserByClerkId(userId);
    if (dbUser) {
      isFavorited = await isFavorite(dbUser.id, property.id);
    }
  }

  const CategoryIcon = categoryIcons[property.category];
  const related = (
    await getProperties({ category: property.category, status: "APPROVED" })
  )
    .filter((item) => item.id !== property.id)
    .slice(0, 3);

  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link
            href="/listings"
            className="inline-flex items-center gap-2 text-sm font-medium text-velora-secondary transition-colors hover:text-velora-primary"
          >
            <ArrowLeft size={16} />
            Back to listings
          </Link>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-md bg-velora-bg px-3 py-1.5 text-sm font-medium text-velora-secondary">
                <CategoryIcon size={16} />
                {categoryLabels[property.category]}
              </div>
              <h1 className="mt-4 max-w-4xl text-3xl font-semibold tracking-tight text-velora-primary sm:text-4xl">
                {property.title}
              </h1>
              <div className="mt-3 flex items-center gap-2 text-sm text-velora-secondary">
                <MapPin size={16} />
                <span>
                  {property.address}, {property.city}, {property.state}{" "}
                  {property.zip}
                </span>
              </div>
            </div>

            <div className="text-left lg:text-right">
              <p className="text-sm text-velora-secondary">
                {property.category === "RENTAL" ? "Monthly rent" : "Price"}
              </p>
              <p className="mt-1 text-3xl font-semibold text-velora-primary">
                {getDisplayPrice(property)}
              </p>
              <div className="mt-3 flex items-center gap-3 lg:justify-end">
                <FavoriteButton propertyId={property.id} initialFavorite={isFavorited} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ImageGallery property={property} />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <PropertyStats property={property} />

            <div className="rounded-lg border border-velora-border bg-velora-card p-5">
              <h2 className="text-lg font-semibold text-velora-primary">
                Description
              </h2>
              <p className="mt-3 text-sm leading-7 text-velora-secondary">
                {property.description}
              </p>
            </div>

            <PropertyDetailsTable property={property} />
          </div>

          <AgentPanel property={property} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-velora-border bg-velora-card py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-velora-primary">
                  Similar listings
                </h2>
                <p className="mt-1 text-sm text-velora-secondary">
                  More {categoryLabels[property.category].toLowerCase()} options
                  nearby.
                </p>
              </div>
              <Link
                href={`/listings?category=${property.category}`}
                className="text-sm font-medium text-velora-accent hover:text-velora-accent/80"
              >
                View all &rarr;
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <PropertyCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  price={Number(item.price)}

                  city={item.city}
                  category={item.category}
                  imageUrl={item.images[0]?.url}
                  details={getPropertyDetails(item.details)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
