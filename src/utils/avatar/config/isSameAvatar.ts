import type { AvatarConfig } from "@/types/avatar";

import { toAvatarConfigPairs } from "./toAvatarConfigPairs";

const toKeyText = (config: AvatarConfig) =>
  toAvatarConfigPairs(config)
    .map(({ key, value }) => `${key}=${String(value)}`)
    .sort()
    .join(";");

// Whether two avatars are stored as the same keys: the same style, symbol,
// preset, parts and colours, in whatever order they were set.
export const isSameAvatar = (a: AvatarConfig, b: AvatarConfig): boolean =>
  toKeyText(a) === toKeyText(b);
