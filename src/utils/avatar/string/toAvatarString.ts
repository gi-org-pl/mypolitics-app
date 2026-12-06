import {
  AVATAR_KIND_IDS,
  AVATAR_REGISTRY,
  AVATAR_STRING_MAX_LENGTH,
  AVATAR_STRING_VERSION,
} from "@/constants/avatar/avatarRegistry";
import type { AvatarValue } from "@/types/avatar";

import { getAvatarStringValue } from "./getAvatarStringValue";
import { toEmojiCodePoints } from "./toEmojiCodePoints";

// An avatar as the string the API and files carry: the current version,
// its kind, then its keys in ascending order with values equal to their
// default left out - so one avatar has exactly one string. Nothing when the
// string would be longer than the field allows, or for an empty emoji.
export const toAvatarString = (avatar: AvatarValue): string | undefined => {
  const kindName =
    avatar.kind === "emoji"
      ? "emoji"
      : avatar.config.style === "05"
        ? "symbol"
        : "person";
  const kindId = AVATAR_KIND_IDS[kindName];
  const pairs = Object.entries(AVATAR_REGISTRY[kindId].keys)
    .map(([keyId, key]) => {
      const value =
        avatar.kind === "emoji"
          ? toEmojiCodePoints(avatar.emoji) || undefined
          : getAvatarStringValue(avatar.config, key);

      return value === undefined ? undefined : `${keyId}:${value}`;
    })
    .filter((pair) => pair !== undefined);

  if (avatar.kind === "emoji" && pairs.length === 0) return undefined;
  const text = [AVATAR_STRING_VERSION, kindId, ...pairs].join(";");

  return text.length > AVATAR_STRING_MAX_LENGTH ? undefined : text;
};
