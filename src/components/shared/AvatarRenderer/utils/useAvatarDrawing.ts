import { useEffect, useMemo, useReducer } from "react";

import { AVATAR_FALLBACK_DISC } from "@/constants/avatar/avatarDrawing";
import type { AvatarConfig } from "@/types/avatar";
import { loadAvatarDrawing } from "@/utils/avatar/drawing/loadAvatarDrawing";
import { toLongHex } from "@/utils/color/toLongHex";
import { useIsHydrated } from "@/utils/router/useIsHydrated";

// The disc colour of an avatar (the orientation colour, or the palette's
// dark grey when it is not a hex colour) and its drawing as an image
// address - nothing while the style's library loads, when it fails to, or
// for no drawing (an emoji avatar). A drawing that is ready is given from the
// first render on, except in the prerender and while the browser hydrates its
// HTML: whether a style is loaded by then differs between the two, so both
// start from the disc.
export const useAvatarDrawing = (config?: AvatarConfig, color?: string) => {
  const isHydrated = useIsHydrated();
  const disc = toLongHex(color) ?? AVATAR_FALLBACK_DISC;
  const drawing = config && loadAvatarDrawing(config, disc);
  const [, redraw] = useReducer((count: number) => count + 1, 0);
  const markup =
    isHydrated && typeof drawing === "string" ? drawing : undefined;

  useEffect(() => {
    if (drawing === undefined || typeof drawing === "string") return;
    let isCurrent = true;

    // A drawing that fails to load leaves the disc; the next render of the
    // avatar tries again.
    drawing.then(
      () => {
        if (isCurrent) redraw();
      },
      () => undefined,
    );

    return () => {
      isCurrent = false;
    };
  }, [drawing]);

  const source = useMemo(
    () =>
      markup === undefined
        ? undefined
        : `data:image/svg+xml,${encodeURIComponent(markup)}`,
    [markup],
  );

  return { disc, source };
};
