import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { toAvatarRendererProps } from "./toAvatarRendererProps";

describe("toAvatarRendererProps()", () => {
  describe("given an emoji avatar", () => {
    it("is the emoji", () => {
      expect(
        toAvatarRendererProps({ kind: "emoji", emoji: "\u{1f6b2}" }),
      ).toEqual({ emoji: "\u{1f6b2}" });
    });
  });

  describe("given a drawing", () => {
    it("is its keys", () => {
      const { config } = AVATAR_IDENTITIES[0];

      expect(toAvatarRendererProps({ kind: "drawing", config })).toEqual({
        config,
      });
    });
  });
});
