"use client";

import { useState } from "react";
import { Check, X, Eye } from "lucide-react";
import { approvePropertyAction, rejectPropertyAction } from "@/app/actions";

interface ApprovalActionsProps {
  propertyId: string;
}

export function ApprovalActions({ propertyId }: ApprovalActionsProps) {
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleApprove() {
    setPending("approve");
    setError(null);
    await approvePropertyAction(propertyId);
    setPending(null);
  }

  async function handleReject(e: React.FormEvent) {
    e.preventDefault();
    setPending("reject");
    setError(null);
    const result = await rejectPropertyAction(propertyId, reason);
    setPending(null);
    if (result.error) {
      setError(result.error);
    } else {
      setShowRejectForm(false);
      setReason("");
    }
  }

  if (showRejectForm) {
    return (
      <form onSubmit={handleReject} className="space-y-2">
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason for rejection..."
          required
          rows={2}
          className="w-full rounded-md border border-velora-border bg-velora-bg px-3 py-2 text-sm text-velora-primary placeholder:text-velora-secondary focus:border-red-500 focus:outline-none focus:ring-1 focus:ring-red-500"
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={pending === "reject"}
            className="rounded-md bg-red-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50"
          >
            {pending === "reject" ? "Rejecting..." : "Confirm reject"}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowRejectForm(false);
              setReason("");
              setError(null);
            }}
            className="rounded-md border border-velora-border px-3 py-1.5 text-xs font-medium text-velora-primary transition-colors hover:border-velora-accent"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleApprove}
        disabled={pending === "approve"}
        className="inline-flex items-center gap-1.5 rounded-md bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-600 transition-colors hover:bg-green-500/20 disabled:opacity-50"
      >
        <Check size={14} />
        {pending === "approve" ? "Approving..." : "Approve"}
      </button>
      <button
        onClick={() => setShowRejectForm(true)}
        disabled={pending !== null}
        className="inline-flex items-center gap-1.5 rounded-md bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/20 disabled:opacity-50"
      >
        <X size={14} />
        Reject
      </button>
      <a
        href={`/listings/${propertyId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-md border border-velora-border px-3 py-1.5 text-xs font-medium text-velora-primary transition-colors hover:border-velora-accent"
      >
        <Eye size={14} />
        View
      </a>
    </div>
  );
}
