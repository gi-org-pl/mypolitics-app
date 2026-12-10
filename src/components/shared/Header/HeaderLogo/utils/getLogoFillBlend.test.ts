import { describe, expect, it } from "vitest";

import { getLogoFillBlend } from "./getLogoFillBlend";

const FROM = "fill-mp-dark-blue";
const TO = "fill-mp-red";

describe("getLogoFillBlend()", () => {
  describe("given a share between the two classes", () => {
    it("blends their tokens in oklab, the share going to the second", () => {
      expect(
        getLogoFillBlend({ fromClassName: FROM, toClassName: TO, share: 0.25 }),
      ).toBe(
        "color-mix(in oklab, var(--color-mp-red) 25%, var(--color-mp-dark-blue))",
      );
    });

    it("writes the share with two decimals at most", () => {
      expect(
        getLogoFillBlend({
          fromClassName: FROM,
          toClassName: TO,
          share: 1 / 3,
        }),
      ).toContain("var(--color-mp-red) 33.33%,");
    });
  });

  describe("given either end of the way", () => {
    it.each([-0.5, 0, 1, 1.5])(
      "has no blend at a share of %d, only the class",
      (share) => {
        expect(
          getLogoFillBlend({ fromClassName: FROM, toClassName: TO, share }),
        ).toBeUndefined();
      },
    );
  });

  describe("given two equal classes", () => {
    it("has no blend", () => {
      expect(
        getLogoFillBlend({ fromClassName: TO, toClassName: TO, share: 0.5 }),
      ).toBeUndefined();
    });
  });
});
