import { useEffect } from "react";

// Keeps room at the bottom of the page for the bar while it is there.
export const useStickyRoom = (className: string) => {
  useEffect(() => {
    document.body.classList.add(className);

    return () => document.body.classList.remove(className);
  }, [className]);
};
