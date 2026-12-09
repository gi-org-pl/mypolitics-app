import type { CSSProperties } from "react";

import { usePageTransitionPaths } from "./usePageTransitionPaths";

// The style that gives an element `name` while a view gives way to another,
// so that it is captured on its own and moved by the stylesheet apart from
// the rest of the page; nothing the rest of the time - a name changes how an
// element is painted, and the prerendered HTML has none.
export const usePageTransitionName = (
  name: string,
): CSSProperties | undefined =>
  usePageTransitionPaths() === undefined
    ? undefined
    : { viewTransitionName: name };
