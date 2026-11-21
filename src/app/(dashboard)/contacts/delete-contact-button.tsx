"use client";

import { useFormStatus } from "react-dom";
import { Trash2, Loader2 } from "lucide-react";
import { deleteContact } from "./actions";

function DeleteButton({ name }: { name: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={`Delete ${name}`}
      title="Delete lead"
      onClick={(e) => {
        if (!confirm(`Delete ${name}? This will permanently remove the lead.`)) {
          e.preventDefault();
        }
      }}
      className="rounded-lg p-1.5 text-muted transition hover:bg-danger/10 hover:text-danger disabled:opacity-50"
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin text-danger" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}

export function DeleteContactButton({
  id,
  name,
}: {
  id: string;
  name: string;
}) {
  return (
    <form action={deleteContact} className="inline-flex">
      <input type="hidden" name="id" value={id} />
      <DeleteButton name={name} />
    </form>
  );
}
