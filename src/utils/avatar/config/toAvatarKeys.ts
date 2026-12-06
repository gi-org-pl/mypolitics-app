import type { AvatarValue } from "@/types/avatar";
import type { ConfigPair } from "@/types/quiz-draft";

import { toAvatarConfigPairs } from "./toAvatarConfigPairs";

// An orientation's avatar as the editor's avatar keys: an emoji as
// `avatar.emoji`, a drawing as its style, symbol, preset, parts and colours.
// No avatar is no keys.
export const toAvatarKeys = (avatar?: AvatarValue): ConfigPair[] => {
  if (avatar === undefined) return [];

  return avatar.kind === "emoji"
    ? [{ key: "avatar.emoji", value: avatar.emoji }]
    : toAvatarConfigPairs(avatar.config);
};
