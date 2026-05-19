import Link from "next/link";
import { requireCurrentDbUser } from "@/lib/auth";
import { getUserFavorites } from "@/lib/db/favorite";
import { PropertyCard } from "@/components/property-card";
import { Heart, Home } from "lucide-react";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Saved Properties",
  description: "Your saved property listings on Velora.",
};

type FavoriteItem = Awaited<ReturnType<typeof getUserFavorites>>[number];

function getPropertyDetails(details: FavoriteItem["property"]["details"]) {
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

export default async function FavoritesPage() {
  const user = await requireCurrentDbUser();
  const favorites = await getUserFavorites(user.id);

  return (
    <div className="bg-velora-bg">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-velora-accent/10 text-velora-accent">
            <Heart size={20} />
          </div>
          <div>
            <p className="text-sm font-medium text-velora-accent">Dashboard</p>
            <h1 className="text-3xl font-semibold tracking-tight text-velora-primary">
              Saved Properties
            </h1>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="mt-12 rounded-lg border border-velora-border bg-velora-card py-16 text-center">
            <Heart size={48} className="mx-auto text-velora-secondary" />
            <h2 className="mt-4 text-lg font-semibold text-velora-primary">
              No saved properties yet
            </h2>
            <p className="mt-2 text-sm text-velora-secondary">
              Browse listings and tap the heart icon to save your favorites.
            </p>
            <Link
              href="/listings"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-velora-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
            >
              <Home size={16} />
              Browse listings
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((fav) => {
              const property = fav.property;
              return (
                <PropertyCard
                  key={fav.id}
                  id={property.id}
                  title={property.title}
                  price={Number(property.price)}

                  city={property.city}
                  category={property.category}
                  imageUrl={property.images[0]?.url}
                  details={getPropertyDetails(property.details)}
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
