import { describe, expect, it } from "vitest";
import type { AvatarValue } from "@/types/avatar";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { getHeaderResult } from "./getHeaderResult";

const orientation = {
  name: "Liberalizm",
  imageUrl: "https://example.org/liberalism.png",
};

describe("getHeaderResult()", () => {
  describe("given an orientation with a confidence of 80 or more", () => {
    it("returns the orientation in the match band", () => {
      expect(getHeaderResult(orientation, 86.6)).toEqual({
        name: "Liberalizm",
        imageUrl: "https://example.org/liberalism.png",
        confidence: 86.6,
        band: "match",
      });
    });
  });

  describe("given a confidence from 50 to below 80", () => {
    it("returns the orientation in the partial band", () => {
      expect(getHeaderResult(orientation, 50)?.band).toBe("partial");
      expect(getHeaderResult(orientation, 79.4)).toMatchObject({
        confidence: 79.4,
        band: "partial",
      });
    });
  });

  describe("given a confidence above 25 and below 50", () => {
    it("returns the orientation in the band of no match", () => {
      expect(getHeaderResult(orientation, 26)).toMatchObject({
        name: "Liberalizm",
        confidence: 26,
        band: "none",
      });
    });
  });

  describe("given a confidence of 25 or less", () => {
    it("returns null", () => {
      expect(getHeaderResult(orientation, 25)).toBeNull();
      expect(getHeaderResult(orientation, 0)).toBeNull();
    });
  });

  describe("given a confidence outside 0-100", () => {
    it("clamps it", () => {
      expect(getHeaderResult(orientation, 140)).toMatchObject({
        confidence: 100,
        band: "match",
      });
      expect(getHeaderResult(orientation, -5)).toBeNull();
    });
  });

  describe("given no orientation", () => {
    it("returns null", () => {
      expect(getHeaderResult(undefined, 90)).toBeNull();
    });
  });

  describe("given no confidence or one that is not a number", () => {
    it("returns null", () => {
      expect(getHeaderResult(orientation)).toBeNull();
      expect(getHeaderResult(orientation, Number.NaN)).toBeNull();
      expect(
        getHeaderResult(orientation, "90" as unknown as number),
      ).toBeNull();
    });
  });

  describe("given an orientation without a name", () => {
    it("returns the result with an empty name", () => {
      expect(getHeaderResult({}, 90)?.name).toBe("");
    });
  });

  describe("given an orientation without an image", () => {
    it("returns the result without an image", () => {
      expect(getHeaderResult({ name: "Liberalizm" }, 90)?.imageUrl).toBe(
        undefined,
      );
    });
  });
});

describe("getHeaderResult()", () => {
  describe("given a header set to name an orientation below a partial match", () => {
    it("returns the orientation in the band of no match, with its confidence", () => {
      expect(getHeaderResult(orientation, 43.67, "named")).toEqual({
        name: "Liberalizm",
        imageUrl: "https://example.org/liberalism.png",
        confidence: 43.67,
        band: "none",
      });
      expect(getHeaderResult(orientation, 0, "named")?.band).toBe("none");
    });

    it("changes nothing from a partial match up", () => {
      expect(getHeaderResult(orientation, 50, "named")).toEqual(
        getHeaderResult(orientation, 50),
      );
      expect(getHeaderResult(orientation, 86.6, "named")).toEqual(
        getHeaderResult(orientation, 86.6),
      );
    });

    it("still returns null without an orientation or a confidence", () => {
      expect(getHeaderResult(undefined, 40, "named")).toBeNull();
      expect(getHeaderResult(orientation, undefined, "named")).toBeNull();
      expect(getHeaderResult(orientation, Number.NaN, "named")).toBeNull();
    });
  });

  describe("given a header set to say that nothing matches", () => {
    it("returns null below a partial match", () => {
      expect(getHeaderResult(orientation, 43.67, "no_match")).toBeNull();
    });
  });

  describe("given an orientation with an avatar", () => {
    it("carries the avatar and the colour it is drawn on", () => {
      const avatar: AvatarValue = {
        kind: "drawing",
        config: AVATAR_IDENTITIES[0].config,
      };

      expect(
        getHeaderResult({ ...orientation, avatar, color: "#945BA4" }, 90),
      ).toMatchObject({ avatar, color: "#945BA4" });
    });
  });
});
