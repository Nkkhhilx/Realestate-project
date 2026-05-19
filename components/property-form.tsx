"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImageUploader } from "@/components/image-uploader";

type InitialData = NonNullable<PropertyFormProps["initialData"]>;

interface PropertyFormProps {
  initialData?: {
    id?: string;
    title: string;
    description: string;
    category: "RESIDENTIAL" | "COMMERCIAL" | "RENTAL";
    price: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    residential?: {
      beds: string;
      baths: string;
      sqft: string;
      yearBuilt?: string;
      lotSize?: string;
      propertyType: string;
    };
    commercial?: {
      sqft: string;
      leaseType: string;
      zoning?: string;
      parkingSpaces?: string;
      yearBuilt?: string;
    };
    rental?: {
      monthlyRent: string;
      deposit: string;
      leaseDuration: string;
      furnished: string;
      availableFrom: string;
      propertyType: string;
    };
    images?: {
      url: string;
      cloudinaryPublicId: string;
      isPrimary: boolean;
      order: number;
    }[];
  };
  action: (formData: FormData) => Promise<{ error?: string; success?: boolean; propertyId?: string }>;
  submitLabel?: string;
  showDraftButton?: boolean;
}

export function PropertyForm({
  initialData,
  action,
  submitLabel = "Save listing",
  showDraftButton = false,
}: PropertyFormProps) {
  const router = useRouter();
  const [category, setCategory] = useState(initialData?.category ?? "RESIDENTIAL");
  const [images, setImages] = useState(initialData?.images ?? []);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setPending(true);
    formData.set("images", JSON.stringify(images));
    const result = await action(formData);
    setPending(false);
    if (result.error) {
      setError(result.error);
    } else {
      router.refresh();
    }
  }

  return (
    <form action={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      <Section title="Basic information" number={1}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-velora-primary">Title</label>
            <input
              type="text"
              name="title"
              defaultValue={initialData?.title}
              required
              placeholder="Modern 3-bedroom house with garden"
              className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-velora-primary">Description</label>
            <textarea
              name="description"
              defaultValue={initialData?.description}
              required
              rows={4}
              placeholder="Describe the property, its features, and what makes it special..."
              className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-velora-primary">Category</label>
            <select
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as typeof category)}
              className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
            >
              <option value="RESIDENTIAL">Residential</option>
              <option value="COMMERCIAL">Commercial</option>
              <option value="RENTAL">Rental</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-velora-primary">
              {category === "RENTAL" ? "Monthly Rent ($)" : "Price ($)"}
            </label>
            <input
              type="number"
              name="price"
              defaultValue={initialData?.price}
              required
              min={0}
              step={category === "RENTAL" ? 1 : 1000}
              placeholder={category === "RENTAL" ? "2500" : "450000"}
              className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-velora-primary">Address</label>
            <input
              type="text"
              name="address"
              defaultValue={initialData?.address}
              required
              placeholder="123 Main Street"
              className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-velora-primary">City</label>
            <input
              type="text"
              name="city"
              defaultValue={initialData?.city}
              required
              placeholder="New York"
              className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-velora-primary">State</label>
              <input
                type="text"
                name="state"
                defaultValue={initialData?.state}
                required
                placeholder="NY"
                className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-velora-primary">ZIP</label>
              <input
                type="text"
                name="zip"
                defaultValue={initialData?.zip}
                required
                placeholder="10001"
                className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Category details" number={2}>
        {category === "RESIDENTIAL" && <ResidentialFields initial={initialData?.residential} />}
        {category === "COMMERCIAL" && <CommercialFields initial={initialData?.commercial} />}
        {category === "RENTAL" && <RentalFields initial={initialData?.rental} />}
      </Section>

      <Section title="Images" number={3}>
        <ImageUploader value={images} onChange={setImages} />
      </Section>

      <div className="flex items-center gap-3 border-t border-velora-border pt-6">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-velora-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90 disabled:opacity-50"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
        {showDraftButton && (
          <button
            type="submit"
            disabled={pending}
            className="rounded-md border border-velora-border px-6 py-2.5 text-sm font-medium text-velora-primary transition-colors hover:border-velora-accent"
          >
            Save as draft
          </button>
        )}
      </div>
    </form>
  );
}

function Section({
  title,
  number,
  children,
}: {
  title: string;
  number: number;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-velora-border bg-velora-card p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-velora-accent text-xs font-semibold text-white">
          {number}
        </div>
        <h3 className="text-lg font-semibold text-velora-primary">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function ResidentialFields({ initial }: { initial?: InitialData["residential"] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="block text-sm font-medium text-velora-primary">Property Type</label>
        <select
          name="propertyType"
          defaultValue={initial?.propertyType ?? "HOUSE"}
          className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        >
          <option value="HOUSE">House</option>
          <option value="APARTMENT">Apartment</option>
          <option value="CONDO">Condo</option>
          <option value="TOWNHOUSE">Townhouse</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Bedrooms</label>
        <input type="number" name="beds" defaultValue={initial?.beds} required min={0} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Bathrooms</label>
        <input type="number" name="baths" defaultValue={initial?.baths} required min={0} step={0.5} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Square Feet</label>
        <input type="number" name="sqft" defaultValue={initial?.sqft} required min={0} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Year Built</label>
        <input type="number" name="yearBuilt" defaultValue={initial?.yearBuilt} min={1800} max={new Date().getFullYear()} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Lot Size (sqft)</label>
        <input type="number" name="lotSize" defaultValue={initial?.lotSize} min={0} step={0.1} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
    </div>
  );
}

function CommercialFields({ initial }: { initial?: InitialData["commercial"] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="block text-sm font-medium text-velora-primary">Lease Type</label>
        <select
          name="leaseType"
          defaultValue={initial?.leaseType ?? "GROSS"}
          className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        >
          <option value="NNN">Triple Net (NNN)</option>
          <option value="GROSS">Gross Lease</option>
          <option value="MODIFIED">Modified Gross</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Square Feet</label>
        <input type="number" name="sqft" defaultValue={initial?.sqft} required min={0} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Zoning</label>
        <input type="text" name="zoning" defaultValue={initial?.zoning} placeholder="e.g. C-1, M-2" className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Parking Spaces</label>
        <input type="number" name="parkingSpaces" defaultValue={initial?.parkingSpaces} min={0} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Year Built</label>
        <input type="number" name="yearBuilt" defaultValue={initial?.yearBuilt} min={1800} max={new Date().getFullYear()} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
    </div>
  );
}

function RentalFields({ initial }: { initial?: InitialData["rental"] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <label className="block text-sm font-medium text-velora-primary">Property Type</label>
        <input type="text" name="propertyType" defaultValue={initial?.propertyType} required placeholder="Apartment, Studio, etc." className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Monthly Rent ($)</label>
        <input type="number" name="monthlyRent" defaultValue={initial?.monthlyRent} required min={0} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Deposit ($)</label>
        <input type="number" name="deposit" defaultValue={initial?.deposit} required min={0} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Lease Duration (months)</label>
        <input type="number" name="leaseDuration" defaultValue={initial?.leaseDuration} required min={1} className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Furnished</label>
        <select
          name="furnished"
          defaultValue={initial?.furnished ?? "UNFURNISHED"}
          className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        >
          <option value="FURNISHED">Furnished</option>
          <option value="UNFURNISHED">Unfurnished</option>
          <option value="SEMI_FURNISHED">Semi-Furnished</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-velora-primary">Available From</label>
        <input type="date" name="availableFrom" defaultValue={initial?.availableFrom} required className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent" />
      </div>
    </div>
  );
}
