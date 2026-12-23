import { useState } from "react";

// How many times the dialog has opened: it goes up at every opening and stays
// while the dialog closes, so what is keyed by it is drawn anew - and plays
// again - when the dialog opens, and stays as it is while the dialog fades
// out.
export const useOpeningCount = (isOpen: boolean): number => {
  const [opening, setOpening] = useState({ isOpen, count: 0 });

  if (opening.isOpen !== isOpen) {
    setOpening({
      isOpen,
      count: isOpen ? opening.count + 1 : opening.count,
    });
  }

  return opening.count;
};
