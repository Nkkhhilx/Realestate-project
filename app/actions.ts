"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireCurrentDbUser, requireRole } from "@/lib/auth";
import { toggleFavorite as dbToggleFavorite } from "@/lib/db/favorite";
import { createInquiry as dbCreateInquiry } from "@/lib/db/inquiry";
import {
  createProperty as dbCreateProperty,
  updateProperty as dbUpdateProperty,
  deleteProperty as dbDeleteProperty,
  submitForReview as dbSubmitForReview,
} from "@/lib/db/property";
import {
  approveProperty as dbApproveProperty,
  rejectProperty as dbRejectProperty,
  updateUserRole as dbUpdateUserRole,
} from "@/lib/db/admin";
import { prisma } from "@/lib/prisma";

export async function toggleFavoriteAction(propertyId: string) {
  const user = await requireCurrentDbUser();
  const isNowFavorite = await dbToggleFavorite(user.id, propertyId);
  revalidatePath(`/listings/${propertyId}`);
  revalidatePath("/favorites");
  revalidatePath("/dashboard/user");
  return isNowFavorite;
}

export async function submitInquiryAction(
  propertyId: string,
  rawFormData: FormData
) {
  const user = await requireCurrentDbUser();

  const message = rawFormData.get("message") as string;
  const contactEmail = rawFormData.get("contactEmail") as string;
  const contactPhone = rawFormData.get("contactPhone") as string;

  if (!message || !contactEmail) {
    return { error: "Message and email are required." };
  }

  if (message.length > 1000) {
    return { error: "Message must be under 1000 characters." };
  }

  await dbCreateInquiry({
    userId: user.id,
    propertyId,
    message,
    contactEmail,
    contactPhone: contactPhone || undefined,
  });

  revalidatePath(`/listings/${propertyId}`);
  revalidatePath("/dashboard/user/inquiries");
  return { success: true };
}

export async function updateProfileAction(rawFormData: FormData) {
  const user = await requireCurrentDbUser();

  const name = rawFormData.get("name") as string;
  const avatar = rawFormData.get("avatar") as string;

  await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(name && { name }),
      ...(avatar && { avatar }),
    },
  });

  revalidatePath("/dashboard/user/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function createListingAction(rawFormData: FormData) {
  const user = await requireRole(["AGENT", "ADMIN"]);

  const title = rawFormData.get("title") as string;
  const description = rawFormData.get("description") as string;
  const category = rawFormData.get("category") as "RESIDENTIAL" | "COMMERCIAL" | "RENTAL";
  const price = parseFloat(rawFormData.get("price") as string);
  const address = rawFormData.get("address") as string;
  const city = rawFormData.get("city") as string;
  const state = rawFormData.get("state") as string;
  const zip = rawFormData.get("zip") as string;

  if (!title || !description || !category || !price || !address || !city || !state || !zip) {
    return { error: "All basic fields are required." };
  }

  const imagesJson = rawFormData.get("images") as string;
  const images = imagesJson ? JSON.parse(imagesJson) : [];

  const propertyData: Record<string, unknown> = {
    agentId: user.id,
    title,
    description,
    category,
    price,
    address,
    city,
    state,
    zip,
    status: "DRAFT",
  };

  if (category === "RESIDENTIAL") {
    propertyData.residential = {
      beds: parseInt(rawFormData.get("beds") as string),
      baths: parseFloat(rawFormData.get("baths") as string),
      sqft: parseInt(rawFormData.get("sqft") as string),
      yearBuilt: rawFormData.get("yearBuilt") ? parseInt(rawFormData.get("yearBuilt") as string) : undefined,
      lotSize: rawFormData.get("lotSize") ? parseFloat(rawFormData.get("lotSize") as string) : undefined,
      propertyType: rawFormData.get("propertyType") as string,
    };
  }

  if (category === "COMMERCIAL") {
    propertyData.commercial = {
      sqft: parseInt(rawFormData.get("sqft") as string),
      leaseType: rawFormData.get("leaseType") as string,
      zoning: rawFormData.get("zoning") as string || undefined,
      parkingSpaces: rawFormData.get("parkingSpaces") ? parseInt(rawFormData.get("parkingSpaces") as string) : undefined,
      yearBuilt: rawFormData.get("yearBuilt") ? parseInt(rawFormData.get("yearBuilt") as string) : undefined,
    };
  }

  if (category === "RENTAL") {
    propertyData.rental = {
      monthlyRent: parseFloat(rawFormData.get("monthlyRent") as string),
      deposit: parseFloat(rawFormData.get("deposit") as string),
      leaseDuration: parseInt(rawFormData.get("leaseDuration") as string),
      furnished: rawFormData.get("furnished") as string,
      availableFrom: new Date(rawFormData.get("availableFrom") as string),
      propertyType: rawFormData.get("propertyType") as string,
    };
  }

  if (images.length > 0) {
    propertyData.images = images;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const property = await dbCreateProperty(propertyData as any);

  if (!property) {
    return { error: "Failed to create listing." };
  }

  revalidatePath("/dashboard/agent");
  revalidatePath("/dashboard/agent/listings");
  return { success: true, propertyId: property.id };
}

export async function updateListingAction(id: string, rawFormData: FormData) {
  const user = await requireRole(["AGENT", "ADMIN"]);

  const title = rawFormData.get("title") as string;
  const description = rawFormData.get("description") as string;
  const category = rawFormData.get("category") as "RESIDENTIAL" | "COMMERCIAL" | "RENTAL";
  const price = parseFloat(rawFormData.get("price") as string);
  const address = rawFormData.get("address") as string;
  const city = rawFormData.get("city") as string;
  const state = rawFormData.get("state") as string;
  const zip = rawFormData.get("zip") as string;

  if (!title || !description || !category || !price || !address || !city || !state || !zip) {
    return { error: "All basic fields are required." };
  }

  const imagesJson = rawFormData.get("images") as string;
  const images = imagesJson ? JSON.parse(imagesJson) : [];

  const propertyData: Record<string, unknown> = {
    title,
    description,
    category,
    price,
    address,
    city,
    state,
    zip,
  };

  if (category === "RESIDENTIAL") {
    propertyData.residential = {
      beds: parseInt(rawFormData.get("beds") as string),
      baths: parseFloat(rawFormData.get("baths") as string),
      sqft: parseInt(rawFormData.get("sqft") as string),
      yearBuilt: rawFormData.get("yearBuilt") ? parseInt(rawFormData.get("yearBuilt") as string) : undefined,
      lotSize: rawFormData.get("lotSize") ? parseFloat(rawFormData.get("lotSize") as string) : undefined,
      propertyType: rawFormData.get("propertyType") as string,
    };
  }

  if (category === "COMMERCIAL") {
    propertyData.commercial = {
      sqft: parseInt(rawFormData.get("sqft") as string),
      leaseType: rawFormData.get("leaseType") as string,
      zoning: rawFormData.get("zoning") as string || undefined,
      parkingSpaces: rawFormData.get("parkingSpaces") ? parseInt(rawFormData.get("parkingSpaces") as string) : undefined,
      yearBuilt: rawFormData.get("yearBuilt") ? parseInt(rawFormData.get("yearBuilt") as string) : undefined,
    };
  }

  if (category === "RENTAL") {
    propertyData.rental = {
      monthlyRent: parseFloat(rawFormData.get("monthlyRent") as string),
      deposit: parseFloat(rawFormData.get("deposit") as string),
      leaseDuration: parseInt(rawFormData.get("leaseDuration") as string),
      furnished: rawFormData.get("furnished") as string,
      availableFrom: new Date(rawFormData.get("availableFrom") as string),
      propertyType: rawFormData.get("propertyType") as string,
    };
  }

  if (images.length > 0) {
    propertyData.images = images;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await dbUpdateProperty(id, user.id, propertyData as any);

  revalidatePath("/dashboard/agent");
  revalidatePath("/dashboard/agent/listings");
  revalidatePath(`/dashboard/agent/edit/${id}`);
  return { success: true };
}

export async function deleteListingAction(id: string) {
  const user = await requireRole(["AGENT", "ADMIN"]);
  await dbDeleteProperty(id, user.id);
  revalidatePath("/dashboard/agent");
  revalidatePath("/dashboard/agent/listings");
  return { success: true };
}

export async function submitForReviewAction(id: string) {
  const user = await requireRole(["AGENT", "ADMIN"]);
  await dbSubmitForReview(id, user.id);
  revalidatePath("/dashboard/agent");
  revalidatePath("/dashboard/agent/listings");
  redirect("/dashboard/agent/listings");
}

export async function approvePropertyAction(id: string) {
  await requireRole(["ADMIN"]);
  await dbApproveProperty(id);
  revalidatePath("/dashboard/admin");
  revalidatePath("/dashboard/admin/approvals");
  return { success: true };
}

export async function rejectPropertyAction(id: string, reason: string) {
  await requireRole(["ADMIN"]);

  if (!reason || reason.trim().length === 0) {
    return { error: "Rejection reason is required." };
  }

  await dbRejectProperty(id, reason.trim());
  revalidatePath("/dashboard/admin");
  revalidatePath("/dashboard/admin/approvals");
  return { success: true };
}

export async function updateUserRoleAction(userId: string, role: string) {
  const user = await requireRole(["ADMIN"]);

  try {
    await dbUpdateUserRole(userId, role as "USER" | "AGENT" | "ADMIN", user.id);
  } catch {
    return { error: "You cannot change your own role." };
  }

  revalidatePath("/dashboard/admin");
  revalidatePath("/dashboard/admin/users");
  return { success: true };
}
