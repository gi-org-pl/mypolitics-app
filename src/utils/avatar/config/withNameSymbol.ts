import type { AvatarConfig } from "@/types/avatar";
import { getNameIcon } from "@/utils/orientation-icon/getNameIcon";

// An avatar as it is drawn for an orientation of this name: a symbol never
// chosen (empty) is the best match for the name; a chosen one stays.
export const withNameSymbol = (
  config: AvatarConfig,
  name: string,
): AvatarConfig =>
  config.symbol === "" ? { ...config, symbol: getNameIcon(name) } : config;
