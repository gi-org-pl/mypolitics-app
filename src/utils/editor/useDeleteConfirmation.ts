import { useState } from "react";

// The id of what the author asked to delete - a language, a category -
// while the shared delete confirmation is open: confirming deletes it,
// cancelling keeps it, and both close the confirmation.
export const useDeleteConfirmation = (onDelete: (id: string) => void) => {
  const [pending, setPending] = useState<string | null>(null);

  return {
    pending,
    ask: (id: string) => setPending(id),
    confirm: () => {
      if (pending !== null) onDelete(pending);
      setPending(null);
    },
    cancel: () => setPending(null),
  };
};
