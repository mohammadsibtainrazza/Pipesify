"use client";

import { useFormStatus } from "react-dom";
import { LogOut } from "lucide-react";
import { logout } from "@/app/login/actions";

function SubmitButton({ showLabel = false }: { showLabel?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label="Sign out"
      title="Sign out of Pipesify"
      className="group flex items-center gap-2 rounded-lg p-1.5 text-muted transition hover:bg-surface-raised hover:text-danger disabled:opacity-50"
    >
      <LogOut className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      {showLabel && <span className="text-xs font-medium">Log out</span>}
    </button>
  );
}

export function LogoutButton({ showLabel = false }: { showLabel?: boolean }) {
  return (
    <form action={logout}>
      <SubmitButton showLabel={showLabel} />
    </form>
  );
}
