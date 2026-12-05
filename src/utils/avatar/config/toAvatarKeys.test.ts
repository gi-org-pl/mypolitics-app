import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "./avatarIdentities.fixtures";
import { toAvatarConfigPairs } from "./toAvatarConfigPairs";
import { toAvatarKeys } from "./toAvatarKeys";

describe("toAvatarKeys()", () => {
  describe("given an emoji avatar", () => {
    it("is the avatar.emoji key", () => {
      expect(toAvatarKeys({ kind: "emoji", emoji: "\u{1f6b2}" })).toEqual([
        { key: "avatar.emoji", value: "\u{1f6b2}" },
      ]);
    });
  });

  describe("given a drawing", () => {
    it("is its avatar keys", () => {
      const { config } = AVATAR_IDENTITIES[0];

      expect(toAvatarKeys({ kind: "drawing", config })).toEqual(
        toAvatarConfigPairs(config),
      );
    });
  });

  describe("given no avatar", () => {
    it("is no keys", () => {
      expect(toAvatarKeys()).toEqual([]);
    });
  });
});
