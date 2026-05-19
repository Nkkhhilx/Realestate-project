import Link from "next/link";
import Image from "next/image";
import { MapPin, Bed, Bath, Square } from "lucide-react";

interface PropertyCardProps {
  id: string;
  title: string;
  price: number;
  address: string;
  city: string;
  category: string;
  imageUrl?: string;
  details?: {
    residential?: { beds: number; baths: number; sqft: number } | null;
    commercial?: { sqft: number } | null;
    rental?: { monthlyRent: number | string; propertyType: string } | null;
  } | null;
}

export function PropertyCard({
  id,
  title,
  price,
  city,
  category,
  imageUrl,
  details,
}: Omit<PropertyCardProps, "address">) {
  const categoryColors = {
    RESIDENTIAL: "bg-velora-accent/10 text-velora-accent",
    COMMERCIAL: "bg-blue-500/10 text-blue-600",
    RENTAL: "bg-green-500/10 text-green-600",
  };

  const categoryLabels = {
    RESIDENTIAL: "Residential",
    COMMERCIAL: "Commercial",
    RENTAL: "Rental",
  };

  const rentalMonthlyRent = details?.rental?.monthlyRent
    ? Number(details.rental.monthlyRent)
    : price;

  const formattedPrice =
    category === "RENTAL"
      ? `$${rentalMonthlyRent.toLocaleString()}/mo`
      : `$${price.toLocaleString()}`;

  return (
    <Link
      href={`/listings/${id}`}
      className="group overflow-hidden rounded-xl border border-velora-border bg-velora-card transition-all hover:border-velora-accent/50 hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-velora-bg">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-velora-secondary">
            No Image
          </div>
        )}
        <div className="absolute left-3 top-3">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryColors[category as keyof typeof categoryColors] || "bg-gray-100 text-gray-600"}`}
          >
            {categoryLabels[category as keyof typeof categoryLabels] || category}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="text-lg font-semibold text-velora-primary">
          {formattedPrice}
        </div>
        <h3 className="mt-1 line-clamp-1 text-sm font-medium text-velora-primary">
          {title}
        </h3>
        <div className="mt-2 flex items-center gap-1 text-sm text-velora-secondary">
          <MapPin size={14} />
          <span className="line-clamp-1">
            {city}
          </span>
        </div>

        {details?.residential && (
          <div className="mt-3 flex items-center gap-4 border-t border-velora-border pt-3 text-xs text-velora-secondary">
            <div className="flex items-center gap-1">
              <Bed size={14} />
              <span>{details.residential.beds} Beds</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath size={14} />
              <span>{details.residential.baths} Baths</span>
            </div>
            <div className="flex items-center gap-1">
              <Square size={14} />
              <span>{details.residential.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        )}

        {details?.commercial && (
          <div className="mt-3 flex items-center gap-4 border-t border-velora-border pt-3 text-xs text-velora-secondary">
            <div className="flex items-center gap-1">
              <Square size={14} />
              <span>{details.commercial.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        )}

        {details?.rental && (
          <div className="mt-3 flex items-center gap-4 border-t border-velora-border pt-3 text-xs text-velora-secondary">
            <div className="flex items-center gap-1">
              <span>{details.rental.propertyType}</span>
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
