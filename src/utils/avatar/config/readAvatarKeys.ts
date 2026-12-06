import type { AvatarValue } from "@/types/avatar";
import type { ConfigPair } from "@/types/quiz-draft";

import { readAvatarConfig } from "./readAvatarConfig";

// The avatar an orientation's keys describe: an emoji when it has one, else
// the drawing its avatar keys describe, else none - an orientation without
// avatar keys is drawn with its image.
export const readAvatarKeys = (
  config: readonly ConfigPair[],
  fallbackSymbol: string,
): AvatarValue | undefined => {
  const emoji = config.find(({ key }) => key === "avatar.emoji")?.value;

  if (typeof emoji === "string" && emoji !== "") {
    return { kind: "emoji", emoji };
  }

  return config.some(({ key }) => key.startsWith("avatar."))
    ? { kind: "drawing", config: readAvatarConfig(config, fallbackSymbol) }
    : undefined;
};
