import { prisma } from "@/lib/prisma";
import { PropertyCategory, PropertyStatus, Role, ResidentialType, CommercialLeaseType, RentalFurnished } from "@/lib/generated/prisma/enums";

// prisma is imported from lib/prisma - no need to instantiate

const IMAGES = {
  residential: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  ],
  commercial: [
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
  ],
  rental: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
  ],
};

async function main() {
  console.log("🌱 Seeding database...");

  await prisma.inquiry.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.image.deleteMany();
  await prisma.rentalDetails.deleteMany();
  await prisma.commercialDetails.deleteMany();
  await prisma.residentialDetails.deleteMany();
  await prisma.propertyDetails.deleteMany();
  await prisma.property.deleteMany();
  await prisma.user.deleteMany();

  const arjun = await prisma.user.create({
    data: {
      clerkId: "clerk_demo_arjun_001",
      email: "arjun@velora.com",
      name: "Arjun Mehta",
      role: Role.AGENT,
    },
  });

  const priya = await prisma.user.create({
    data: {
      clerkId: "clerk_demo_priya_002",
      email: "priya@velora.com",
      name: "Priya Sharma",
      role: Role.AGENT,
    },
  });

  await prisma.user.create({
    data: {
      clerkId: "clerk_demo_admin_003",
      email: "admin@velora.com",
      name: "Admin",
      role: Role.ADMIN,
    },
  });

  console.log("✅ Users created");

  const residentialProperties = [
    {
      title: "Modern Victorian in Pacific Heights",
      description: "Stunning Victorian-inspired home with modern finishes, panoramic bay views, chef's kitchen with marble countertops, and a private garden. Walking distance to top-rated schools and boutique shopping.",
      price: 2450000,
      address: "2847 Pacific Avenue",
      city: "San Francisco",
      state: "CA",
      zip: "94115",
      lat: 37.7925,
      lng: -122.4382,
      status: PropertyStatus.APPROVED,
      details: {
        residential: {
          beds: 4,
          baths: 3,
          sqft: 2800,
          yearBuilt: 2018,
          lotSize: 3500,
          propertyType: ResidentialType.HOUSE,
        },
      },
      images: [IMAGES.residential[0], IMAGES.residential[1], IMAGES.residential[2]],
    },
    {
      title: "Downtown Austin Loft",
      description: "Industrial-chic loft in the heart of downtown Austin. Exposed brick walls, 14-foot ceilings, floor-to-ceiling windows with skyline views. Steps from live music venues and restaurants on 6th Street.",
      price: 685000,
      address: "412 Congress Avenue, Unit 8B",
      city: "Austin",
      state: "TX",
      zip: "78701",
      lat: 30.2672,
      lng: -97.7431,
      status: PropertyStatus.APPROVED,
      details: {
        residential: {
          beds: 2,
          baths: 2,
          sqft: 1400,
          yearBuilt: 2015,
          propertyType: ResidentialType.APARTMENT,
        },
      },
      images: [IMAGES.residential[3], IMAGES.residential[4]],
    },
    {
      title: "Mountain View Townhouse",
      description: "Beautiful townhouse with stunning Rocky Mountain views. Open floor plan, updated kitchen, finished basement, and attached two-car garage. Close to hiking trails and parks.",
      price: 520000,
      address: "1523 Summit Ridge Drive",
      city: "Denver",
      state: "CO",
      zip: "80203",
      lat: 39.7392,
      lng: -104.9903,
      status: PropertyStatus.APPROVED,
      details: {
        residential: {
          beds: 3,
          baths: 2.5,
          sqft: 1900,
          yearBuilt: 2012,
          lotSize: 2200,
          propertyType: ResidentialType.TOWNHOUSE,
        },
      },
      images: [IMAGES.residential[5], IMAGES.residential[0]],
    },
    {
      title: "Craftsman Bungalow",
      description: "Classic Seattle Craftsman with original woodwork, built-ins, and a wraparound porch. Updated systems, new roof, and a beautifully landscaped backyard with mature fruit trees.",
      price: 890000,
      address: "3215 NE 65th Street",
      city: "Seattle",
      state: "WA",
      zip: "98115",
      lat: 47.6768,
      lng: -122.2857,
      status: PropertyStatus.PENDING,
      details: {
        residential: {
          beds: 3,
          baths: 2,
          sqft: 1750,
          yearBuilt: 1925,
          lotSize: 4800,
          propertyType: ResidentialType.HOUSE,
        },
      },
      images: [IMAGES.residential[1], IMAGES.residential[3], IMAGES.residential[5]],
    },
  ];

  const commercialProperties = [
    {
      title: "SOMA Office Space",
      description: "Premium office space in San Francisco's tech corridor. Open floor plan with private offices, conference rooms, and a rooftop terrace. High-speed fiber internet and 24/7 building access.",
      price: 12000,
      address: "525 Market Street, Floor 12",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      lat: 37.7901,
      lng: -122.3991,
      status: PropertyStatus.APPROVED,
      details: {
        commercial: {
          sqft: 3200,
          zoning: "C-3-O",
          parkingSpaces: 4,
          leaseType: CommercialLeaseType.NNN,
          yearBuilt: 2005,
        },
      },
      images: [IMAGES.commercial[0], IMAGES.commercial[1]],
    },
    {
      title: "Manhattan Retail Storefront",
      description: "Prime retail location on SoHo's busiest shopping street. Large display windows, open floor plan, basement storage. Incredible foot traffic and surrounded by luxury brands.",
      price: 25000,
      address: "128 Prince Street",
      city: "New York",
      state: "NY",
      zip: "10012",
      lat: 40.7241,
      lng: -73.9978,
      status: PropertyStatus.APPROVED,
      details: {
        commercial: {
          sqft: 1800,
          zoning: "M1-5A",
          parkingSpaces: 0,
          leaseType: CommercialLeaseType.GROSS,
        },
      },
      images: [IMAGES.commercial[2], IMAGES.commercial[3], IMAGES.commercial[4]],
    },
    {
      title: "Chicago Warehouse",
      description: "Flexible warehouse space with high ceilings, loading docks, and office build-out potential. Ideal for distribution, light manufacturing, or creative studio space.",
      price: 8500,
      address: "1800 W Fulton Street",
      city: "Chicago",
      state: "IL",
      zip: "60612",
      lat: 41.8866,
      lng: -87.6727,
      status: PropertyStatus.APPROVED,
      details: {
        commercial: {
          sqft: 8000,
          zoning: "M1-2",
          parkingSpaces: 12,
          leaseType: CommercialLeaseType.MODIFIED,
          yearBuilt: 1980,
        },
      },
      images: [IMAGES.commercial[5], IMAGES.commercial[0]],
    },
    {
      title: "Austin Tech Hub Office",
      description: "Modern office in Austin's growing tech district. Collaborative workspace, private meeting rooms, kitchen, and outdoor patio. Walking distance to restaurants and public transit.",
      price: 15000,
      address: "98 San Jacinto Blvd, Suite 400",
      city: "Austin",
      state: "TX",
      zip: "78701",
      lat: 30.2642,
      lng: -97.7415,
      status: PropertyStatus.PENDING,
      details: {
        commercial: {
          sqft: 4500,
          zoning: "CBD",
          parkingSpaces: 8,
          leaseType: CommercialLeaseType.NNN,
          yearBuilt: 2020,
        },
      },
      images: [IMAGES.commercial[3], IMAGES.commercial[4]],
    },
  ];

  const rentalProperties = [
    {
      title: "SF Bay View Apartment",
      description: "Luxury apartment with sweeping bay views from every room. High-end finishes, in-unit laundry, building gym, and rooftop deck. Pet-friendly with nearby parks.",
      price: 3800,
      address: "888 Howard Street, Unit 22A",
      city: "San Francisco",
      state: "CA",
      zip: "94103",
      lat: 37.7825,
      lng: -122.4058,
      status: PropertyStatus.APPROVED,
      details: {
        rental: {
          monthlyRent: 3800,
          deposit: 3800,
          leaseDuration: 12,
          furnished: RentalFurnished.FURNISHED,
          availableFrom: new Date("2025-06-01"),
          propertyType: "Apartment",
        },
      },
      images: [IMAGES.rental[0], IMAGES.rental[1]],
    },
    {
      title: "LA Beach Condo",
      description: "Sun-drenched condo just blocks from Venice Beach. Open concept living, modern kitchen, private balcony, and assigned parking. Perfect for beach lovers.",
      price: 2900,
      address: "1456 Pacific Avenue",
      city: "Los Angeles",
      state: "CA",
      zip: "90291",
      lat: 33.9850,
      lng: -118.4695,
      status: PropertyStatus.APPROVED,
      details: {
        rental: {
          monthlyRent: 2900,
          deposit: 2900,
          leaseDuration: 12,
          furnished: RentalFurnished.UNFURNISHED,
          availableFrom: new Date("2025-07-01"),
          propertyType: "Condo",
        },
      },
      images: [IMAGES.rental[2], IMAGES.rental[3], IMAGES.rental[4]],
    },
    {
      title: "Miami Penthouse",
      description: "Spectacular penthouse with 360-degree views of the Atlantic and Miami skyline. Private elevator, wraparound terrace, chef's kitchen, and smart home technology throughout.",
      price: 5500,
      address: "1000 S Pointe Drive, PH-1",
      city: "Miami",
      state: "FL",
      zip: "33139",
      lat: 25.7617,
      lng: -80.1318,
      status: PropertyStatus.APPROVED,
      details: {
        rental: {
          monthlyRent: 5500,
          deposit: 11000,
          leaseDuration: 12,
          furnished: RentalFurnished.SEMI_FURNISHED,
          availableFrom: new Date("2025-06-15"),
          propertyType: "Penthouse",
        },
      },
      images: [IMAGES.rental[5], IMAGES.rental[0]],
    },
    {
      title: "Portland Garden Studio",
      description: "Charming studio in a quiet Portland neighborhood with a private garden. Recently renovated with eco-friendly materials. Close to food carts, breweries, and public transit.",
      price: 1600,
      address: "2341 SE Division Street",
      city: "Portland",
      state: "OR",
      zip: "97202",
      lat: 45.5051,
      lng: -122.6406,
      status: PropertyStatus.PENDING,
      details: {
        rental: {
          monthlyRent: 1600,
          deposit: 1600,
          leaseDuration: 6,
          furnished: RentalFurnished.FURNISHED,
          availableFrom: new Date("2025-05-20"),
          propertyType: "Studio",
        },
      },
      images: [IMAGES.rental[1], IMAGES.rental[3]],
    },
  ];

  const allProperties = [
    { agentId: arjun.id, category: PropertyCategory.RESIDENTIAL, properties: residentialProperties },
    { agentId: priya.id, category: PropertyCategory.COMMERCIAL, properties: commercialProperties },
    { agentId: priya.id, category: PropertyCategory.RENTAL, properties: rentalProperties },
  ];

  for (const group of allProperties) {
    for (const prop of group.properties) {
      const { details, images, ...baseData } = prop;

      const property = await prisma.property.create({
        data: {
          ...baseData,
          agentId: group.agentId,
          category: group.category,
          description: baseData.description,
        },
      });

      const propertyDetails = await prisma.propertyDetails.create({
        data: {
          propertyId: property.id,
        },
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const detailsAny = details as any;

      if (group.category === PropertyCategory.RESIDENTIAL && detailsAny.residential) {
        await prisma.residentialDetails.create({
          data: {
            propertyId: propertyDetails.id,
            ...detailsAny.residential,
          },
        });
      }

      if (group.category === PropertyCategory.COMMERCIAL && detailsAny.commercial) {
        await prisma.commercialDetails.create({
          data: {
            propertyId: propertyDetails.id,
            ...detailsAny.commercial,
          },
        });
      }

      if (group.category === PropertyCategory.RENTAL && detailsAny.rental) {
        await prisma.rentalDetails.create({
          data: {
            propertyId: propertyDetails.id,
            ...detailsAny.rental,
          },
        });
      }

      for (let i = 0; i < images.length; i++) {
        await prisma.image.create({
          data: {
            propertyId: property.id,
            url: images[i],
            cloudinaryPublicId: `demo_${property.id}_${i}`,
            isPrimary: i === 0,
            order: i,
          },
        });
      }
    }
  }

  console.log("✅ 12 properties seeded (4 residential, 4 commercial, 4 rental)");
  console.log("✅ 36 images attached");
  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
    .finally(async () => {
    await prisma.$disconnect();
  });
