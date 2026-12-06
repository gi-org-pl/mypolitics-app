import type { AvatarConfig } from "@/types/avatar";

import { DEFAULT_SWATCH } from "../AvatarParts.constants";

// The avatar with one colour changed; the default swatch takes the colour
// out, so the part is drawn in its own colours again.
export const withAvatarColor = (
  config: AvatarConfig,
  slot: string,
  swatch: string,
): AvatarConfig => {
  const { [slot]: _changed, ...others } = config.colors;

  return {
    ...config,
    colors: swatch === DEFAULT_SWATCH ? others : { ...others, [slot]: swatch },
  };
};
