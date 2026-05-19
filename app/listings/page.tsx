import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Filter, Home, Key, Search, SlidersHorizontal, X } from "lucide-react";
import { getProperties } from "@/lib/db/property";
import { PropertyCard } from "@/components/property-card";

export const dynamic = 'force-dynamic';
import type { FilterQuery, PropertyCategory, SortOption } from "@/types";

export const metadata: Metadata = {
  title: "Listings",
  description: "Browse residential, commercial, and rental properties on Velora.",
};

type SearchParams = {
  [key: string]: string | string[] | undefined;
};

type Listing = Awaited<ReturnType<typeof getProperties>>[number];

const categories: Array<{
  label: string;
  value: PropertyCategory;
  icon: typeof Home;
}> = [
  { label: "Residential", value: "RESIDENTIAL", icon: Home },
  { label: "Commercial", value: "COMMERCIAL", icon: Building2 },
  { label: "Rental", value: "RENTAL", icon: Key },
];

const sortOptions: Array<{ label: string; value: SortOption }> = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
  { label: "Price low to high", value: "price-asc" },
  { label: "Price high to low", value: "price-desc" },
  { label: "Largest space", value: "sqft-desc" },
];

function getParam(params: SearchParams, key: string) {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

function getNumberParam(params: SearchParams, key: string) {
  const value = getParam(params, key);
  if (!value) return undefined;

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function getCategoryParam(params: SearchParams): PropertyCategory | undefined {
  const value = getParam(params, "category");
  return value === "RESIDENTIAL" || value === "COMMERCIAL" || value === "RENTAL"
    ? value
    : undefined;
}

function getSortParam(params: SearchParams): SortOption {
  const value = getParam(params, "sort");
  return sortOptions.some((option) => option.value === value)
    ? (value as SortOption)
    : "newest";
}

function getPropertyDetails(details: Listing["details"]) {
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

function buildFilters(params: SearchParams): FilterQuery {
  return {
    category: getCategoryParam(params),
    city: getParam(params, "city")?.trim() || undefined,
    minPrice: getNumberParam(params, "minPrice"),
    maxPrice: getNumberParam(params, "maxPrice"),
    minBeds: getNumberParam(params, "minBeds"),
    minBaths: getNumberParam(params, "minBaths"),
    minSqft: getNumberParam(params, "minSqft"),
    maxSqft: getNumberParam(params, "maxSqft"),
    search: getParam(params, "search")?.trim() || undefined,
    status: "APPROVED",
  };
}

function activeFilterCount(filters: FilterQuery) {
  return [
    filters.category,
    filters.city,
    filters.minPrice,
    filters.maxPrice,
    filters.minBeds,
    filters.minBaths,
    filters.minSqft,
    filters.maxSqft,
    filters.search,
  ].filter((value) => value !== undefined && value !== "").length;
}

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters = buildFilters(params);
  const sort = getSortParam(params);
  const properties = await getProperties(filters, sort);
  const filterCount = activeFilterCount(filters);

  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium text-velora-accent">
                Property search
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-velora-primary sm:text-4xl">
                Browse listings
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-velora-secondary">
                Search approved residential, commercial, and rental properties
                by location, price, space, and core property details.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map(({ label, value, icon: Icon }) => (
                <Link
                  key={value}
                  href={`/listings?category=${value}`}
                  className="inline-flex items-center gap-2 rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm font-medium text-velora-secondary transition-colors hover:border-velora-accent hover:text-velora-primary"
                >
                  <Icon size={16} />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <form
              action="/listings"
              className="rounded-lg border border-velora-border bg-velora-card p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-velora-primary">
                  <Filter size={16} />
                  Filters
                </div>
                {filterCount > 0 && (
                  <Link
                    href="/listings"
                    className="inline-flex items-center gap-1 text-xs font-medium text-velora-secondary hover:text-velora-primary"
                  >
                    <X size={14} />
                    Clear
                  </Link>
                )}
              </div>

              <div className="space-y-4">
                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Search
                  </span>
                  <div className="relative mt-1">
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-velora-secondary"
                    />
                    <input
                      name="search"
                      defaultValue={filters.search}
                      placeholder="City, address, keyword"
                      className="h-10 w-full rounded-md border border-velora-border bg-velora-bg pl-9 pr-3 text-sm text-velora-primary outline-none transition-colors placeholder:text-velora-secondary focus:border-velora-accent"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    Category
                  </span>
                  <select
                    name="category"
                    defaultValue={filters.category ?? ""}
                    className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                  >
                    <option value="">Any category</option>
                    {categories.map(({ label, value }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                    City
                  </span>
                  <input
                    name="city"
                    defaultValue={filters.city}
                    placeholder="San Francisco"
                    className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors placeholder:text-velora-secondary focus:border-velora-accent"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Min price
                    </span>
                    <input
                      name="minPrice"
                      type="number"
                      min="0"
                      defaultValue={filters.minPrice}
                      className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Max price
                    </span>
                    <input
                      name="maxPrice"
                      type="number"
                      min="0"
                      defaultValue={filters.maxPrice}
                      className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Beds
                    </span>
                    <input
                      name="minBeds"
                      type="number"
                      min="0"
                      defaultValue={filters.minBeds}
                      className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Baths
                    </span>
                    <input
                      name="minBaths"
                      type="number"
                      min="0"
                      step="0.5"
                      defaultValue={filters.minBaths}
                      className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Min sqft
                    </span>
                    <input
                      name="minSqft"
                      type="number"
                      min="0"
                      defaultValue={filters.minSqft}
                      className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-medium uppercase tracking-wide text-velora-secondary">
                      Max sqft
                    </span>
                    <input
                      name="maxSqft"
                      type="number"
                      min="0"
                      defaultValue={filters.maxSqft}
                      className="mt-1 h-10 w-full rounded-md border border-velora-border bg-velora-bg px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-velora-primary px-4 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
                >
                  <SlidersHorizontal size={16} />
                  Apply filters
                </button>
              </div>
            </form>
          </aside>

          <div>
            <div className="mb-4 flex flex-col gap-3 border-b border-velora-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-velora-primary">
                  {properties.length}{" "}
                  {properties.length === 1 ? "property" : "properties"} found
                </p>
                {filterCount > 0 && (
                  <p className="mt-1 text-sm text-velora-secondary">
                    {filterCount} active {filterCount === 1 ? "filter" : "filters"}
                  </p>
                )}
              </div>

              <form action="/listings" className="flex items-center gap-2">
                {Object.entries(params).map(([key, value]) => {
                  if (key === "sort" || value === undefined) return null;
                  const safeValue = Array.isArray(value) ? value[0] : value;
                  return (
                    <input key={key} type="hidden" name={key} value={safeValue} />
                  );
                })}
                <label
                  htmlFor="sort"
                  className="text-sm font-medium text-velora-secondary"
                >
                  Sort
                </label>
                <select
                  id="sort"
                  name="sort"
                  defaultValue={sort}
                  className="h-10 rounded-md border border-velora-border bg-velora-card px-3 text-sm text-velora-primary outline-none transition-colors focus:border-velora-accent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="h-10 rounded-md border border-velora-border bg-velora-card px-3 text-sm font-medium text-velora-primary transition-colors hover:border-velora-accent"
                >
                  Update
                </button>
              </form>
            </div>

            {properties.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {properties.map((property) => (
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
            ) : (
              <div className="rounded-lg border border-dashed border-velora-border bg-velora-card px-6 py-16 text-center">
                <p className="text-base font-semibold text-velora-primary">
                  No listings match your search.
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-velora-secondary">
                  Try widening the price range, removing a detail filter, or
                  searching a nearby city.
                </p>
                <Link
                  href="/listings"
                  className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-velora-primary px-4 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90"
                >
                  Reset search
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
