import { useState } from "react";

// The language the author asked to remove, while the confirmation is open:
// confirming removes it, cancelling keeps it, and both close the
// confirmation.
export const useLanguageRemoval = (onRemove: (code: string) => void) => {
  const [pending, setPending] = useState<string | null>(null);

  return {
    pending,
    ask: (code: string) => setPending(code),
    confirm: () => {
      if (pending !== null) onRemove(pending);
      setPending(null);
    },
    cancel: () => setPending(null),
  };
};
