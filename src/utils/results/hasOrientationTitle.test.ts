import { describe, expect, it } from "vitest";
import type { Orientation } from "@/types/orientation";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { hasOrientationTitle } from "./hasOrientationTitle";

const orientation: Orientation = {
  id: "radicalism",
  type: "ideology",
  name: "Radykalizm",
  imageUrl: "https://example.com/radicalism.svg",
};

describe("hasOrientationTitle()", () => {
  describe("given a name and an image", () => {
    it("returns true", () => {
      expect(hasOrientationTitle(orientation)).toBe(true);
    });
  });

  describe("given a name without an image", () => {
    it("returns true", () => {
      expect(hasOrientationTitle({ ...orientation, imageUrl: undefined })).toBe(
        true,
      );
    });
  });

  describe("given an image without a name", () => {
    it.each(["", " \n ", undefined])("returns true for the name %j", (name) => {
      expect(hasOrientationTitle({ ...orientation, name })).toBe(true);
    });
  });

  describe("given neither a name nor an image", () => {
    it.each([undefined, ""])("returns false for the image %j", (imageUrl) => {
      expect(
        hasOrientationTitle({
          id: "x",
          type: "ideology",
          name: "  ",
          imageUrl,
        }),
      ).toBe(false);
    });
  });

  describe("given an avatar alone", () => {
    it("returns true", () => {
      expect(
        hasOrientationTitle({
          id: "socialism",
          type: "ideology",
          avatar: {
            kind: "drawing" as const,
            config: AVATAR_IDENTITIES[0].config,
          },
        }),
      ).toBe(true);
    });
  });
});
