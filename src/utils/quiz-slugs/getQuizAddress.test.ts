import { describe, expect, it } from "vitest";

import { getQuizAddress } from "./getQuizAddress";

const COMMUNITY = {
  id: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
  isOfficial: false,
  projectId: "0c1d2e3f-5b6a-4798-8a9b-4f1e2d3c4a5b",
};

const IDENTITY = {
  id: "s1",
  isOfficial: true,
  projectId: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
};

describe("getQuizAddress()", () => {
  describe("given a quiz of myPolitics with slugs", () => {
    it("is the main one, whatever slug the app keeps for its project", () => {
      expect(
        getQuizAddress({ ...IDENTITY, slugs: ["tozsamosc", "qt-2025"] }),
      ).toBe("tozsamosc");
    });
  });

  describe("given a quiz of myPolitics without slugs the app keeps one for", () => {
    it("is that slug", () => {
      expect(getQuizAddress(IDENTITY)).toBe("qt-2025");
    });
  });

  describe("given a quiz of myPolitics without slugs the app keeps none for", () => {
    it("is nothing", () => {
      expect(
        getQuizAddress({ id: "s1", isOfficial: true, projectId: "unknown" }),
      ).toBeUndefined();
    });
  });

  describe("given a quiz of the community with slugs", () => {
    it("is the main one", () => {
      expect(
        getQuizAddress({ ...COMMUNITY, slugs: ["woda", "stary-adres"] }),
      ).toBe("woda");
    });
  });

  describe("given a version a newer one replaced", () => {
    it("is the address of the newer one", () => {
      expect(getQuizAddress({ ...COMMUNITY, address: "woda" })).toBe("woda");
    });
  });

  describe("given a quiz of the community without slugs", () => {
    it("is its identifier", () => {
      expect(getQuizAddress(COMMUNITY)).toBe(COMMUNITY.id);
    });
  });
});
