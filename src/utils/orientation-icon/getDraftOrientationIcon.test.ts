import { describe, expect, it } from "vitest";

import { getDraftOrientationIcon } from "./getDraftOrientationIcon";

describe("getDraftOrientationIcon()", () => {
  describe("given a stored icon of the set", () => {
    it("gives it, whatever the name and an image behind it", () => {
      expect(
        getDraftOrientationIcon(
          [
            { key: "icon", value: " fa-dove " },
            { key: "image", value: "https://example.org/a.png" },
          ],
          "Rowerzysta",
        ),
      ).toBe("fa-dove");
    });
  });

  describe("given no look of its own", () => {
    it("gives the icon that fits the name, the star for a name nothing fits", () => {
      expect(getDraftOrientationIcon([], "Rowerzysta")).toBe("fa-bicycle");
      expect(
        getDraftOrientationIcon([{ key: "icon", value: "fa-nothing" }], "Kot"),
      ).toBe("fa-star");
    });
  });

  describe("given an avatar or an image of its own", () => {
    it.each([
      [[{ key: "avatar.style", value: "01" }]],
      [[{ key: "avatar.emoji", value: "🚲" }]],
      [
        [
          { key: "icon", value: "fa-dove" },
          { key: "avatar.style", value: "04" },
        ],
      ],
      [[{ key: "image", value: "https://example.org/a.png" }]],
      [[{ key: "image.f", value: "https://example.org/f.png" }]],
    ])("gives nothing for %j", (config) => {
      expect(getDraftOrientationIcon(config, "Rowerzysta")).toBeUndefined();
    });
  });
});
