import { useLingui } from "@lingui/react";
import { useMemo } from "react";

import type { HomeEditorOrientation } from "@/types/home-editor-example";
import type { Orientation } from "@/types/orientation";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

// The orientations of an example quiz as the app's components draw them.
export const useExampleOrientations = (
  orientations: readonly HomeEditorOrientation[],
): Orientation[] => {
  const { i18n } = useLingui();

  return useMemo(
    () =>
      orientations.map(({ id, name, color, icon, figure }) => ({
        id,
        type: figure ? "character" : "identity",
        name: i18n._(name),
        color,
        avatar: figure && { kind: "drawing", config: figure },
        imageUrl: toOrientationIconUrl(icon, color),
      })),
    [orientations, i18n],
  );
};
