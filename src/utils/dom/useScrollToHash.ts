import { useEffect } from "react";

// Brings the element named by the hash of the address into view once, when
// the component first appears. A page opened at an address with an anchor
// (`/privacy#uzywane-pliki-cookies`) is drawn by the scripts after the
// browser has looked for the anchor, and React Router restores no position
// on the first load, so without this the page would open at the top. A hash
// that names no element, or cannot be decoded, changes nothing.
export const useScrollToHash = (): void => {
  useEffect(() => {
    const { hash } = window.location;

    if (hash.length < 2) return;

    try {
      document
        .getElementById(decodeURIComponent(hash.slice(1)))
        ?.scrollIntoView();
    } catch {
      // A malformed escape in the hash: there is nothing to scroll to.
    }
  }, []);
};
