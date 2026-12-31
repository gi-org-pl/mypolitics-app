import { useState } from "react";

// Whether the earlier versions of a quiz are open: as the author left them,
// until there is, or is no more, a reason to show them.
export const useRevealedVersions = (hasReason: boolean) => {
  const [choice, setChoice] = useState({ isOpen: false, hasReason: false });
  const isOpen = choice.hasReason === hasReason ? choice.isOpen : hasReason;

  return {
    isOpen,
    toggle: () => setChoice({ isOpen: !isOpen, hasReason }),
  };
};
