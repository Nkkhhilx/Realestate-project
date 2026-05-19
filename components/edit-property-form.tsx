"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PropertyForm } from "@/components/property-form";
import { updateListingAction } from "@/app/actions";

interface EditPropertyFormProps {
  propertyId: string;
  initialData: NonNullable<React.ComponentProps<typeof PropertyForm>["initialData"]>;
}

export function EditPropertyForm({ propertyId, initialData }: EditPropertyFormProps) {
  const router = useRouter();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpdate(formData: FormData) {
    setError(null);
    const result = await updateListingAction(propertyId, formData);
    if (result.error) {
      setError(result.error);
      return { error: result.error };
    }
    setSuccess(true);
    router.refresh();
    setTimeout(() => setSuccess(false), 3000);
    return { success: true };
  }

  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-500">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-4 text-sm text-green-500">
          Changes saved successfully.
        </div>
      )}
      <PropertyForm
        initialData={initialData}
        action={handleUpdate}
        submitLabel="Save changes"
      />
    </div>
  );
}
