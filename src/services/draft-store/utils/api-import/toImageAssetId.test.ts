import { describe, expect, it } from "vitest";

import { toImageAssetId } from "./toImageAssetId";

describe("toImageAssetId()", () => {
  describe("given the id of a quiz", () => {
    it("keeps its first 30 characters and ends with the image's six digits", () => {
      expect(
        toImageAssetId("5A0E7C1B-3D2F-4E6A-9B8C-0123456789AB", 0x2_01),
      ).toBe("5a0e7c1b-3d2f-4e6a-9b8c-012345000201");
    });

    it("gives the logo and the banner of one quiz different ids", () => {
      const id = "5a0e7c1b-3d2f-4e6a-9b8c-0123456789ab";

      expect(toImageAssetId(id, 0x2_00)).not.toBe(toImageAssetId(id, 0x2_01));
    });
  });
});
