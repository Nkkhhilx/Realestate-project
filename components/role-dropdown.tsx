"use client";

import { useState } from "react";
import { updateUserRoleAction } from "@/app/actions";
import { cn } from "@/lib/utils";

interface RoleDropdownProps {
  userId: string;
  currentRole: string;
  isCurrentUser: boolean;
}

export function RoleDropdown({ userId, currentRole, isCurrentUser }: RoleDropdownProps) {
  const [role, setRole] = useState(currentRole);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const roles = ["USER", "AGENT", "ADMIN"] as const;

  const roleColors: Record<string, string> = {
    USER: "bg-gray-500/10 text-gray-500",
    AGENT: "bg-blue-500/10 text-blue-600",
    ADMIN: "bg-red-500/10 text-red-600",
  };

  async function handleChange(newRole: string) {
    if (isCurrentUser) return;
    setPending(true);
    setError(null);
    const result = await updateUserRoleAction(userId, newRole);
    setPending(false);
    if (result.error) {
      setError(result.error);
    } else {
      setRole(newRole);
    }
  }

  if (isCurrentUser) {
    return (
      <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", roleColors[currentRole])}>
        {currentRole} (you)
      </span>
    );
  }

  return (
    <div className="space-y-1">
      <select
        value={role}
        onChange={(e) => handleChange(e.target.value)}
        disabled={pending}
        className="rounded-md border border-velora-border bg-velora-bg px-2 py-1 text-xs font-medium text-velora-primary focus:border-velora-accent focus:outline-none focus:ring-1 focus:ring-velora-accent disabled:opacity-50"
      >
        {roles.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
