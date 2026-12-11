import { describe, expect, it } from "vitest";

import { getQuizAddress } from "./getQuizAddress";

const COMMUNITY = {
  id: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
  isOfficial: false,
  projectId: "0c1d2e3f-5b6a-4798-8a9b-4f1e2d3c4a5b",
};

describe("getQuizAddress()", () => {
  describe("given a quiz of myPolitics the app keeps a slug for", () => {
    it("is that slug, whatever slugs the quiz has", () => {
      expect(
        getQuizAddress({
          id: "s1",
          isOfficial: true,
          projectId: "5ab50822-e95e-4c7c-a1d6-14aceb68f108",
          slugs: ["inny-adres"],
        }),
      ).toBe("mypolitics");
    });
  });

  describe("given a quiz of myPolitics the app keeps no slug for", () => {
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

  describe("given a quiz of the community without slugs", () => {
    it("is its identifier", () => {
      expect(getQuizAddress(COMMUNITY)).toBe(COMMUNITY.id);
    });
  });
});
