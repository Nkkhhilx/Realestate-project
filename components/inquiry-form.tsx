"use client";

import { useState, useTransition } from "react";
import { submitInquiryAction } from "@/app/actions";
import { Mail, Send, CheckCircle } from "lucide-react";

interface InquiryFormProps {
  propertyId: string;
  agentEmail: string;
  propertyTitle: string;
}

export function InquiryForm({ propertyId, agentEmail, propertyTitle }: InquiryFormProps) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success?: boolean; error?: string } | null>(null);

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await submitInquiryAction(propertyId, formData);
      setResult(res);
    });
  }

  if (result?.success) {
    return (
      <div className="mt-5 rounded-md bg-green-500/10 p-4 text-center">
        <CheckCircle size={24} className="mx-auto text-green-500" />
        <p className="mt-2 text-sm font-medium text-green-500">
          Inquiry sent successfully
        </p>
        <p className="mt-1 text-sm text-velora-secondary">
          The agent will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="mt-5 space-y-3">
      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder={`Hi, I'm interested in ${propertyTitle}...`}
          required
          maxLength={1000}
          className="w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        />
      </div>

      <div>
        <label htmlFor="contactEmail" className="sr-only">
          Email
        </label>
        <input
          type="email"
          id="contactEmail"
          name="contactEmail"
          placeholder="Your email address"
          required
          className="w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        />
      </div>

      <div>
        <label htmlFor="contactPhone" className="sr-only">
          Phone (optional)
        </label>
        <input
          type="tel"
          id="contactPhone"
          name="contactPhone"
          placeholder="Phone number (optional)"
          className="w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent"
        />
      </div>

      {result?.error && (
        <p className="text-sm text-red-500">{result.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-velora-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-velora-accent/90 disabled:opacity-50"
      >
        {pending ? (
          "Sending..."
        ) : (
          <>
            <Send size={16} />
            Send inquiry
          </>
        )}
      </button>

      <a
        href={`mailto:${agentEmail}?subject=${encodeURIComponent(`Inquiry about ${propertyTitle}`)}`}
        className="flex w-full items-center justify-center gap-2 rounded-md border border-velora-border px-4 py-2.5 text-sm font-medium text-velora-primary transition-colors hover:border-velora-accent"
      >
        <Mail size={16} />
        Or email directly
      </a>
    </form>
  );
}
