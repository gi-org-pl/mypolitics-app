import { useEffect } from "react";

// While the screen is locked it takes no pointer, so the second and third
// press of a quick series land on the page under it, and a double or triple
// press there selects text. For as long as the lock holds, no selection may
// start anywhere in the document.
export const useNoSelectionWhileLocked = (isLocked: boolean): void => {
  useEffect(() => {
    if (!isLocked) return;

    const preventSelection = (event: Event) => event.preventDefault();

    document.addEventListener("selectstart", preventSelection);

    return () => document.removeEventListener("selectstart", preventSelection);
  }, [isLocked]);
};
