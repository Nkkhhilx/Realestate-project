import { prisma } from "@/lib/prisma";
import type { FilterQuery, SortOption } from "@/types";
import type { PropertyStatus, PropertyCategory } from "@/lib/generated/prisma/enums";

export async function getProperties(filters: FilterQuery = {}, sort: SortOption = "newest") {
  const { category, city, minPrice, maxPrice, search, status } = filters;

  const where = {
    ...(category && { category }),
    ...(city && { city: { contains: city, mode: "insensitive" as const } }),
    ...(minPrice !== undefined && { price: { gte: minPrice } }),
    ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" as const } },
        { description: { contains: search, mode: "insensitive" as const } },
        { address: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(status && { status }),
  };

  const orderBy = getOrderBy(sort);

  return prisma.property.findMany({
    where,
    orderBy,
    include: {
      images: { orderBy: { order: "asc" } },
      details: {
        include: {
          residential: true,
          commercial: true,
          rental: true,
        },
      },
      agent: { select: { name: true, email: true } },
    },
  });
}

export async function getPropertyById(id: string) {
  return prisma.property.findUnique({
    where: { id },
    include: {
      images: { orderBy: { order: "asc" } },
      details: {
        include: {
          residential: true,
          commercial: true,
          rental: true,
        },
      },
      agent: { select: { id: true, name: true, email: true } },
    },
  });
}

export async function getFeaturedProperties(limit = 6) {
  return prisma.property.findMany({
    where: { status: "APPROVED" },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      images: { orderBy: { order: "asc" }, take: 1 },
      details: {
        include: {
          residential: true,
          commercial: true,
          rental: true,
        },
      },
    },
  });
}

export async function getPropertiesByCategory(
  category: "RESIDENTIAL" | "COMMERCIAL" | "RENTAL",
  limit = 4
) {
  return prisma.property.findMany({
    where: { category, status: "APPROVED" },
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      images: { orderBy: { order: "asc" } },
      details: {
        include: {
          residential: true,
          commercial: true,
          rental: true,
        },
      },
    },
  });
}

function getOrderBy(sort: SortOption) {
  switch (sort) {
    case "price-asc":
      return { price: "asc" as const };
    case "price-desc":
      return { price: "desc" as const };
    case "sqft-desc":
      return { createdAt: "desc" as const };
    case "oldest":
      return { createdAt: "asc" as const };
    default:
      return { createdAt: "desc" as const };
  }
}

export async function getAgentProperties(agentId: string) {
  return prisma.property.findMany({
    where: { agentId },
    orderBy: { createdAt: "desc" },
    include: {
      images: { orderBy: { order: "asc" }, take: 1 },
      _count: {
        select: { inquiries: true },
      },
    },
  });
}

export async function getAgentPropertyById(id: string, agentId: string) {
  return prisma.property.findUnique({
    where: { id, agentId },
    include: {
      images: { orderBy: { order: "asc" } },
      details: {
        include: {
          residential: true,
          commercial: true,
          rental: true,
        },
      },
    },
  });
}

export async function createProperty(data: {
  agentId: string;
  title: string;
  description: string;
  category: PropertyCategory;
  price: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat?: number;
  lng?: number;
  status?: PropertyStatus;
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
  images?: {
    url: string;
    cloudinaryPublicId: string;
    isPrimary?: boolean;
    order?: number;
  }[];
}) {
  const { images, residential, commercial, rental, ...propertyData } = data;

  return prisma.$transaction(async (tx) => {
    const property = await tx.property.create({
      data: {
        ...propertyData,
        status: data.status ?? "DRAFT",
      },
    });

    const detailsData: Record<string, unknown> = { propertyId: property.id };
    if (residential) detailsData.residential = { create: residential };
    if (commercial) detailsData.commercial = { create: commercial };
    if (rental) detailsData.rental = { create: rental };

    if (Object.keys(detailsData).length > 1) {
      await tx.propertyDetails.create({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data: detailsData as any,
      });
    }

    if (images && images.length > 0) {
      await tx.image.createMany({
        data: images.map((img, i) => ({
          propertyId: property.id,
          url: img.url,
          cloudinaryPublicId: img.cloudinaryPublicId,
          isPrimary: img.isPrimary ?? i === 0,
          order: img.order ?? i,
        })),
      });
    }

    return tx.property.findUnique({
      where: { id: property.id },
      include: {
        images: { orderBy: { order: "asc" } },
        details: {
          include: {
            residential: true,
            commercial: true,
            rental: true,
          },
        },
      },
    });
  });
}

export async function updateProperty(
  id: string,
  agentId: string,
  data: {
    title?: string;
    description?: string;
    category?: PropertyCategory;
    price?: number;
    address?: string;
    city?: string;
    state?: string;
    zip?: string;
    lat?: number;
    lng?: number;
    status?: PropertyStatus;
    residential?: {
      beds?: number;
      baths?: number;
      sqft?: number;
      yearBuilt?: number;
      lotSize?: number;
      propertyType?: string;
    };
    commercial?: {
      sqft?: number;
      zoning?: string;
      parkingSpaces?: number;
      leaseType?: string;
      yearBuilt?: number;
    };
    rental?: {
      monthlyRent?: number;
      deposit?: number;
      leaseDuration?: number;
      furnished?: string;
      availableFrom?: Date;
      propertyType?: string;
    };
    images?: {
      id?: string;
      url: string;
      cloudinaryPublicId: string;
      isPrimary?: boolean;
      order?: number;
    }[];
  }
) {
  const { images, residential, commercial, rental, ...propertyData } = data;

  return prisma.$transaction(async (tx) => {
    const existing = await tx.property.findUnique({
      where: { id, agentId },
      include: {
        details: {
          include: {
            residential: true,
            commercial: true,
            rental: true,
          },
        },
        images: true,
      },
    });

    if (!existing) {
      throw new Error("Property not found or you do not own it");
    }

    await tx.property.update({
      where: { id },
      data: propertyData,
    });

    if (existing.details) {
      if (residential && existing.details.residential) {
        await tx.residentialDetails.updateMany({
          where: { propertyId: existing.details.id },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          data: residential as any,
        });
      }
      if (commercial && existing.details.commercial) {
        await tx.commercialDetails.updateMany({
          where: { propertyId: existing.details.id },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          data: commercial as any,
        });
      }
      if (rental && existing.details.rental) {
        await tx.rentalDetails.updateMany({
          where: { propertyId: existing.details.id },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          data: rental as any,
        });
      }
    }

    if (images) {
      await tx.image.deleteMany({ where: { propertyId: id } });
      if (images.length > 0) {
        await tx.image.createMany({
          data: images.map((img, i) => ({
            propertyId: id,
            url: img.url,
            cloudinaryPublicId: img.cloudinaryPublicId,
            isPrimary: img.isPrimary ?? i === 0,
            order: img.order ?? i,
          })),
        });
      }
    }

    return tx.property.findUnique({
      where: { id },
      include: {
        images: { orderBy: { order: "asc" } },
        details: {
          include: {
            residential: true,
            commercial: true,
            rental: true,
          },
        },
      },
    });
  });
}

export async function deleteProperty(id: string, agentId: string) {
  const property = await prisma.property.findUnique({
    where: { id, agentId },
  });

  if (!property) {
    throw new Error("Property not found or you do not own it");
  }

  return prisma.property.delete({ where: { id } });
}

export async function submitForReview(id: string, agentId: string) {
  const property = await prisma.property.findUnique({
    where: { id, agentId },
  });

  if (!property) {
    throw new Error("Property not found or you do not own it");
  }

  if (property.status !== "DRAFT" && property.status !== "REJECTED") {
    throw new Error("Only draft or rejected listings can be submitted for review");
  }

  return prisma.property.update({
    where: { id },
    data: { status: "PENDING" },
  });
}
