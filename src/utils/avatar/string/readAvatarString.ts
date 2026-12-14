import { NO_PART } from "@/constants/avatar/avatarParts";
import {
  AVATAR_NO_PART_VALUE,
  AVATAR_REGISTRY,
  AVATAR_STRING_MAX_LENGTH,
  AVATAR_STRING_VERSION,
} from "@/constants/avatar/avatarRegistry";
import type { AvatarValue } from "@/types/avatar";
import type { ConfigPair } from "@/types/quiz-draft";
import { readAvatarConfig } from "@/utils/avatar/config/readAvatarConfig";

import { readEmojiCodePoints } from "./readEmojiCodePoints";

const NUMBER = /^\d+$/;
const PAIR = /^(\d+):([0-9a-f]+(?:-[0-9a-f]+)*)$/;

// The avatar an avatar string describes, or nothing when it is not one:
// empty, longer than the field allows, not of the form
// `<version>;<kind>(;<key>:<value>)*`, of an unknown version or kind, or an
// emoji that is not a valid sequence of code points. An unknown key is
// ignored, a key given twice counts once (the first), and an unknown value
// takes its default - the drawing reads it the way it reads the editor's
// avatar keys, with `fallbackSymbol` for a symbol it does not know. An icon
// (kind 4) is no avatar: `readIconAvatarString` reads it.
export const readAvatarString = (
  text: string,
  fallbackSymbol: string,
): AvatarValue | undefined => {
  if (text.length === 0 || text.length > AVATAR_STRING_MAX_LENGTH) {
    return undefined;
  }
  const [version, kindId = "", ...pairs] = text.split(";");
  const kind = NUMBER.test(kindId)
    ? AVATAR_REGISTRY[Number(kindId)]
    : undefined;

  if (
    version !== String(AVATAR_STRING_VERSION) ||
    kind === undefined ||
    kind.name === "icon"
  ) {
    return undefined;
  }
  const values = new Map<number, string>();

  for (const pair of pairs) {
    const match = PAIR.exec(pair);

    if (match === null) return undefined;
    if (!values.has(Number(match[1]))) values.set(Number(match[1]), match[2]);
  }

  if (kind.name === "emoji") {
    const emoji = readEmojiCodePoints(values.get(1));

    return emoji === undefined ? undefined : { kind: "emoji", emoji };
  }
  const keys: ConfigPair[] = [];

  for (const [keyId, { field, values: options = [] }] of Object.entries(
    kind.keys,
  )) {
    const stored = values.get(Number(keyId));
    const number =
      stored !== undefined && NUMBER.test(stored) ? Number(stored) : -1;
    const value =
      number === AVATAR_NO_PART_VALUE && field.startsWith("part.")
        ? NO_PART
        : options[number - 1];

    if (value !== undefined) keys.push({ key: `avatar.${field}`, value });
  }
  // The style a kind draws when it names none; a style it names comes first.
  keys.push({
    key: "avatar.style",
    value: kind.name === "symbol" ? "05" : "01",
  });

  return { kind: "drawing", config: readAvatarConfig(keys, fallbackSymbol) };
};
