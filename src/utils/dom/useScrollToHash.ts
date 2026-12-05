import { useEffect } from "react";

const findHashTarget = (): HTMLElement | null => {
  const { hash } = window.location;

  if (hash.length < 2) return null;

  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    // A malformed escape in the hash: it names no element.
    return null;
  }
};

// Brings the element named by the hash of the address into view when the
// component first appears. A page opened at an address with an anchor is
// drawn by the scripts after the browser has looked for the anchor, and
// React Router restores no position on the first load, so without this the
// page would open at the top. The web fonts arrive later and change the
// height of the text above the element, so it is brought into view again
// once they have loaded - unless the person has gone to another anchor of
// the page meanwhile. A hash that names no element changes nothing.
export const useScrollToHash = (): void => {
  useEffect(() => {
    const target = findHashTarget();

    if (!target) return;

    let isMounted = true;

    target.scrollIntoView();
    document.fonts?.ready.then(() => {
      if (isMounted && findHashTarget() === target) target.scrollIntoView();
    });

    return () => {
      isMounted = false;
    };
  }, []);
};
