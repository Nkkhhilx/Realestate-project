export type PropertyCategory = "RESIDENTIAL" | "COMMERCIAL" | "RENTAL";
export type PropertyStatus = "DRAFT" | "PENDING" | "APPROVED" | "REJECTED";
export type UserRole = "USER" | "AGENT" | "ADMIN";

export interface FilterQuery {
  category?: PropertyCategory;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  minBaths?: number;
  minSqft?: number;
  maxSqft?: number;
  propertyType?: string;
  status?: PropertyStatus;
  search?: string;
}

export type SortOption = "newest" | "oldest" | "price-asc" | "price-desc" | "sqft-desc";

export interface CategoryFields {
  RESIDENTIAL: {
    beds: number;
    baths: number;
    sqft: number;
    yearBuilt?: number;
    lotSize?: number;
    propertyType: string;
  };
  COMMERCIAL: {
    sqft: number;
    zoning?: string;
    parkingSpaces?: number;
    leaseType: string;
    yearBuilt?: number;
  };
  RENTAL: {
    monthlyRent: number;
    deposit: number;
    leaseDuration: number;
    furnished: string;
    availableFrom: Date;
    propertyType: string;
  };
}
