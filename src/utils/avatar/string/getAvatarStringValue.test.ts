import { describe, expect, it } from "vitest";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { AVATAR_REGISTRY } from "@/constants/avatar/avatarRegistry";
import type { AvatarConfig } from "@/types/avatar";
import { toAvatarSymbolIcon } from "@/utils/orientation-icon/toAvatarSymbolIcon";

import { getAvatarStringValue } from "./getAvatarStringValue";

const PERSON = AVATAR_REGISTRY[2].keys;
const FIGURE: AvatarConfig = {
  style: "01",
  symbol: "rose",
  preset: "m",
  parts: { ...AVATAR_PRESETS.m.parts },
  colors: { ...AVATAR_PRESETS.m.colors },
};

describe("getAvatarStringValue()", () => {
  describe("given a value equal to its default", () => {
    it("leaves the key out", () => {
      expect(getAvatarStringValue(FIGURE, PERSON[1])).toBeUndefined();
      expect(getAvatarStringValue(FIGURE, PERSON[2])).toBeUndefined();
      expect(getAvatarStringValue(FIGURE, PERSON[4])).toBeUndefined();
      expect(getAvatarStringValue(FIGURE, PERSON[14])).toBeUndefined();
    });
  });

  describe("given the symbol", () => {
    it("always writes it, an old symbol as the number of its icon", () => {
      expect(getAvatarStringValue(FIGURE, PERSON[3])).toBe(
        (PERSON[3].values ?? []).indexOf(
          toAvatarSymbolIcon(FIGURE.symbol) ?? "",
        ) + 1,
      );
    });
  });

  describe("given a value other than its default", () => {
    it("writes its number", () => {
      const config = {
        ...FIGURE,
        style: "04" as const,
        preset: "f" as const,
        parts: { face: "long" },
      };

      expect(getAvatarStringValue(config, PERSON[1])).toBe(2);
      expect(getAvatarStringValue(config, PERSON[2])).toBe(2);
      expect(getAvatarStringValue(config, PERSON[4])).toBe(4);
    });
  });

  describe("given an optional part the preset has, left out", () => {
    it("writes 0", () => {
      const config = { ...FIGURE, parts: { face: "oval" } };

      expect(getAvatarStringValue(config, PERSON[9])).toBe(0);
    });
  });

  describe("given a part the avatar leaves out and the preset has not", () => {
    it("leaves the key out", () => {
      expect(getAvatarStringValue(FIGURE, PERSON[10])).toBeUndefined();
      expect(
        getAvatarStringValue({ ...FIGURE, parts: {} }, PERSON[4]),
      ).toBeUndefined();
    });
  });

  describe("given a part or colour its style or preset does not draw", () => {
    it("leaves the key out", () => {
      const silhouette = { ...FIGURE, style: "04" as const };

      expect(
        getAvatarStringValue(
          { ...FIGURE, parts: { hairFront: "cap" } },
          PERSON[7],
        ),
      ).toBeUndefined();
      expect(
        getAvatarStringValue(
          { ...silhouette, parts: { top: "suit" } },
          PERSON[12],
        ),
      ).toBeUndefined();
      expect(
        getAvatarStringValue(
          { ...silhouette, colors: { skin: "skin5" } },
          PERSON[14],
        ),
      ).toBeUndefined();
    });
  });

  describe("given a value or field the registry does not know", () => {
    it("leaves the key out", () => {
      expect(
        getAvatarStringValue({ ...FIGURE, symbol: "unknown" }, PERSON[3]),
      ).toBeUndefined();
      expect(
        getAvatarStringValue(FIGURE, { field: "part.tail", values: ["x"] }),
      ).toBeUndefined();
      expect(getAvatarStringValue(FIGURE, { field: "emoji" })).toBeUndefined();
    });
  });
});
