import { useLayoutEffect } from "react";

import { LEGACY_LEGAL_ANCHORS } from "@/constants/legal";

// The anchor an old Polish hash of a legal document is now, or nothing for a
// hash that is not one.
export const toLegalAnchor = (hash: string): string | undefined => {
  try {
    const anchor = decodeURIComponent(hash.replace(/^#/, ""));

    return Object.hasOwn(LEGACY_LEGAL_ANCHORS, anchor)
      ? LEGACY_LEGAL_ANCHORS[anchor]
      : undefined;
  } catch {
    return undefined;
  }
};

// Replaces an old Polish hash of the address with the English anchor of the
// same section before the page scrolls to it, in place of the current entry
// of the history, so a saved link opens at its section with the new address.
export const useLegacyLegalAnchor = (): void => {
  useLayoutEffect(() => {
    const anchor = toLegalAnchor(window.location.hash);

    if (anchor === undefined) return;

    const { pathname, search } = window.location;

    window.history.replaceState(
      window.history.state,
      "",
      `${pathname}${search}#${anchor}`,
    );
  }, []);
};
