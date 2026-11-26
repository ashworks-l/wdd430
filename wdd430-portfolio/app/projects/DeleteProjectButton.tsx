
"use client";

import { deleteProject } from "@/lib/actions";

interface DeleteProjectButtonProps {
  id: number;
}

export default function DeleteProjectButton({
  id,
}: DeleteProjectButtonProps) {
  return (
    <form
      action={deleteProject}
      onSubmit={(event) => {
        if (!window.confirm("Are you sure you want to delete this project?")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />

      <button
        type="submit"
        className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
        >
        Delete
      </button>
    </form>
  );
}
