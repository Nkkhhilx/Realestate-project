export interface CreateListingInput {
  title: string;
  description: string;
  category: "RESIDENTIAL" | "COMMERCIAL" | "RENTAL";
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat?: number;
  lng?: number;
  residential?: {
    beds: number;
    baths: number;
    sqft: number;
    yearBuilt?: number;
    lotSize?: number;
    propertyType: string;
  };
  commercial?: {
    sqft: number;
    zoning?: string;
    parkingSpaces?: number;
    leaseType: string;
    yearBuilt?: number;
  };
  rental?: {
    monthlyRent: number;
    deposit: number;
    leaseDuration: number;
    furnished: string;
    availableFrom: Date;
    propertyType: string;
  };
  images?: string[];
}

export interface UpdateListingInput extends Partial<CreateListingInput> {
  id: string;
}
