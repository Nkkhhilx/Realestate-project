import { getFeaturedProperties, getPropertiesByCategory } from "@/lib/db/property";
import { PropertyCard } from "@/components/property-card";
import { Search, Home, Building2, Key } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/logo";
import type { Metadata } from "next";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Find Your Perfect Property — Velora",
  description: "Discover residential, commercial, and rental properties. Your all-in-one real estate platform for buying, selling, and renting.",
  openGraph: {
    title: "Velora — Find Your Perfect Property",
    description: "Discover residential, commercial, and rental properties. Your all-in-one real estate platform.",
    type: "website",
  },
};

function getPropertyDetails(details: Awaited<ReturnType<typeof getFeaturedProperties>>[number]["details"]) {
  if (!details) return undefined;
  return {
    residential: details.residential
      ? {
          beds: details.residential.beds,
          baths: details.residential.baths,
          sqft: details.residential.sqft,
        }
      : null,
    commercial: details.commercial
      ? { sqft: details.commercial.sqft }
      : null,
    rental: details.rental
      ? {
          monthlyRent: Number(details.rental.monthlyRent),
          propertyType: details.rental.propertyType,
        }
      : null,
  };
}

export default async function HomePage() {
  const featured = await getFeaturedProperties(6);
  const residential = await getPropertiesByCategory("RESIDENTIAL", 4);
  const commercial = await getPropertiesByCategory("COMMERCIAL", 4);
  const rental = await getPropertiesByCategory("RENTAL", 4);

  return (
    <div>
      <section className="relative overflow-hidden bg-velora-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-velora-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6">
              <Logo size="lg" />
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-velora-primary sm:text-5xl lg:text-6xl">
              Find Your Perfect Property
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-velora-secondary">
              Residential, commercial, and rental listings — all in one place.
            </p>

            <div className="mx-auto mt-8 max-w-2xl">
              <form action="/listings" className="relative">
                <input
                  type="text"
                  name="search"
                  placeholder="Search by city, address, or property name..."
                  className="w-full rounded-xl border border-velora-border bg-velora-card px-5 py-4 pr-12 text-sm text-velora-primary shadow-sm placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-velora-primary p-2.5 text-white transition-colors hover:bg-velora-primary/90"
                >
                  <Search size={18} />
                </button>
              </form>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/listings?category=RESIDENTIAL"
                className="flex items-center gap-2 rounded-full border border-velora-border bg-velora-card px-4 py-2 text-sm text-velora-secondary transition-colors hover:border-velora-accent hover:text-velora-primary"
              >
                <Home size={16} />
                Residential
              </Link>
              <Link
                href="/listings?category=COMMERCIAL"
                className="flex items-center gap-2 rounded-full border border-velora-border bg-velora-card px-4 py-2 text-sm text-velora-secondary transition-colors hover:border-velora-accent hover:text-velora-primary"
              >
                <Building2 size={16} />
                Commercial
              </Link>
              <Link
                href="/listings?category=RENTAL"
                className="flex items-center gap-2 rounded-full border border-velora-border bg-velora-card px-4 py-2 text-sm text-velora-secondary transition-colors hover:border-velora-accent hover:text-velora-primary"
              >
                <Key size={16} />
                Rental
              </Link>
            </div>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-velora-primary">
                Featured Properties
              </h2>
              <p className="mt-1 text-sm text-velora-secondary">
                Our latest and best listings
              </p>
            </div>
            <Link
              href="/listings"
              className="text-sm font-medium text-velora-accent transition-colors hover:text-velora-accent/80"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                price={Number(property.price)}

                city={property.city}
                category={property.category}
                imageUrl={property.images[0]?.url}
                details={getPropertyDetails(property.details)}
              />
            ))}
          </div>
        </section>
      )}

      <section className="bg-velora-bg py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-velora-primary">
                Residential
              </h2>
              <p className="mt-1 text-sm text-velora-secondary">
                Houses, apartments, condos, and townhouses
              </p>
            </div>
            <Link
              href="/listings?category=RESIDENTIAL"
              className="text-sm font-medium text-velora-accent transition-colors hover:text-velora-accent/80"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {residential.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                price={Number(property.price)}

                city={property.city}
                category={property.category}
                imageUrl={property.images[0]?.url}
                details={getPropertyDetails(property.details)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-velora-primary">
              Commercial
            </h2>
            <p className="mt-1 text-sm text-velora-secondary">
              Office spaces, retail, and warehouses
            </p>
          </div>
          <Link
            href="/listings?category=COMMERCIAL"
            className="text-sm font-medium text-velora-accent transition-colors hover:text-velora-accent/80"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commercial.map((property) => (
            <PropertyCard
              key={property.id}
              id={property.id}
              title={property.title}
              price={Number(property.price)}

              city={property.city}
              category={property.category}
              imageUrl={property.images[0]?.url}
              details={getPropertyDetails(property.details)}
            />
          ))}
        </div>
      </section>

      <section className="bg-velora-bg py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-velora-primary">
                Rental
              </h2>
              <p className="mt-1 text-sm text-velora-secondary">
                Apartments, condos, and studios for rent
              </p>
            </div>
            <Link
              href="/listings?category=RENTAL"
              className="text-sm font-medium text-velora-accent transition-colors hover:text-velora-accent/80"
            >
              View all &rarr;
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rental.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                price={Number(property.price)}

                city={property.city}
                category={property.category}
                imageUrl={property.images[0]?.url}
                details={getPropertyDetails(property.details)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-velora-primary py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Want to list your property?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-velora-secondary">
            Join thousands of agents and property owners reaching more buyers on Velora.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <CtaButtons />
            <Link
              href="/contact"
              className="rounded-lg border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

async function CtaButtons() {
  const { auth } = await import("@clerk/nextjs/server");
  const { getUserByClerkId } = await import("@/lib/db/user");
  const Link = (await import("next/link")).default;

  const { userId } = await auth();
  let href = "/sign-up";

  if (userId) {
    const dbUser = await getUserByClerkId(userId);
    if (dbUser && (dbUser.role === "AGENT" || dbUser.role === "ADMIN")) {
      href = "/dashboard/agent/create";
    }
  }

  return (
    <Link
      href={href}
      className="rounded-lg bg-velora-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-velora-accent/90"
    >
      Get Started
    </Link>
  );
}
