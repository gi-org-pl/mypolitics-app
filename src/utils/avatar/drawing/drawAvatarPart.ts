import type { AvatarPartDrawing } from "@/types/avatar";

import { fillAvatarPaints } from "./fillAvatarPaints";

// A part as SVG markup in the given paints: its layers whose condition
// holds, with the part's defaults for the paints the avatar does not set.
// Nothing for no part.
export const drawAvatarPart = (
  drawing: AvatarPartDrawing | undefined,
  paints: Readonly<Record<string, string>>,
) => {
  if (drawing === undefined) return "";
  const withDefaults = { ...paints };

  for (const [name, paint] of Object.entries(drawing.defaults ?? {})) {
    if (!Object.hasOwn(paints, name)) {
      withDefaults[name] = fillAvatarPaints(`{${paint}}`, paints);
    }
  }

  return drawing.layers
    .filter(
      ({ when, unless }) =>
        (when === undefined || Object.hasOwn(paints, when)) &&
        (unless === undefined || !Object.hasOwn(paints, unless)),
    )
    .map(({ markup }) => fillAvatarPaints(markup, withDefaults))
    .join("");
};
