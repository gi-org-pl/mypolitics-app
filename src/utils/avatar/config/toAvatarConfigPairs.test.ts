import { describe, expect, it } from "vitest";

import { toAvatarConfigPairs } from "./toAvatarConfigPairs";

describe("toAvatarConfigPairs()", () => {
  describe("given an avatar", () => {
    it("is its keys, one per part and colour", () => {
      expect(
        toAvatarConfigPairs({
          style: "04",
          symbol: "eu",
          preset: "f",
          parts: { face: "oval" },
          colors: { hair: "brown" },
        }),
      ).toEqual([
        { key: "avatar.style", value: "04" },
        { key: "avatar.symbol", value: "eu" },
        { key: "avatar.preset", value: "f" },
        { key: "avatar.part.face", value: "oval" },
        { key: "avatar.color.hair", value: "brown" },
        { key: "avatar.part.glasses", value: "none" },
        { key: "avatar.part.earrings", value: "none" },
        { key: "avatar.part.neck", value: "none" },
      ]);
    });
  });
});
