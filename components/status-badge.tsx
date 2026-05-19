import { cn } from "@/lib/utils";

const statusConfig = {
  DRAFT: { label: "Draft", className: "bg-gray-500/10 text-gray-500" },
  PENDING: { label: "Pending", className: "bg-yellow-500/10 text-yellow-600" },
  APPROVED: { label: "Approved", className: "bg-green-500/10 text-green-600" },
  REJECTED: { label: "Rejected", className: "bg-red-500/10 text-red-600" },
};

export function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status as keyof typeof statusConfig];
  if (!config) return null;

  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", config.className)}>
      {config.label}
    </span>
  );
}
