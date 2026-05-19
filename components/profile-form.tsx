"use client";

import { useState, useTransition } from "react";
import { updateProfileAction } from "@/app/actions";
import { CheckCircle } from "lucide-react";

interface ProfileFormProps {
  initialName: string;
  initialEmail: string;
  initialAvatar: string;
}

export function ProfileForm({ initialName, initialEmail, initialAvatar }: ProfileFormProps) {
  const [pending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);

  function handleSubmit(formData: FormData) {
    setSuccess(false);
    startTransition(async () => {
      await updateProfileAction(formData);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    });
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-velora-primary">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          defaultValue={initialName}
          placeholder="Your name"
          className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-velora-primary">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={initialEmail}
          disabled
          className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg/50 px-3 py-2 text-sm text-velora-secondary"
        />
        <p className="mt-1 text-xs text-velora-secondary">
          Email is managed through your authentication provider.
        </p>
      </div>

      <div>
        <label htmlFor="avatar" className="block text-sm font-medium text-velora-primary">
          Avatar URL
        </label>
        <input
          type="url"
          id="avatar"
          name="avatar"
          defaultValue={initialAvatar}
          placeholder="https://example.com/avatar.jpg"
          className="mt-1 w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        />
      </div>

      {success && (
        <div className="flex items-center gap-2 text-sm text-green-500">
          <CheckCircle size={16} />
          Profile updated successfully
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-velora-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-primary/90 disabled:opacity-50"
      >
        {pending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}
