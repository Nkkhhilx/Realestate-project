"use client";

import { useState } from "react";
import { deleteListingAction, submitForReviewAction } from "@/app/actions";
import { Edit, Send, Trash2 } from "lucide-react";
import Link from "next/link";

interface ListingActionsProps {
  propertyId: string;
  status: string;
}

export function ListingActions({ propertyId, status }: ListingActionsProps) {
  const [deleting, setDeleting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this listing?")) return;
    setDeleting(true);
    await deleteListingAction(propertyId);
  }

  async function handleSubmit() {
    setSubmitting(true);
    await submitForReviewAction(propertyId);
  }

  return (
    <div className="flex items-center justify-end gap-1">
      {(status === "DRAFT" || status === "REJECTED") && (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting}
          className="rounded-md p-1.5 text-velora-accent transition-colors hover:bg-velora-accent/10 disabled:opacity-50"
          title="Submit for review"
        >
          <Send size={16} />
        </button>
      )}
      <Link
        href={`/dashboard/agent/edit/${propertyId}`}
        className="rounded-md p-1.5 text-velora-primary transition-colors hover:bg-velora-bg"
        title="Edit"
      >
        <Edit size={16} />
      </Link>
      <button
        type="button"
        onClick={handleDelete}
        disabled={deleting}
        className="rounded-md p-1.5 text-red-500 transition-colors hover:bg-red-500/10 disabled:opacity-50"
        title="Delete"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
