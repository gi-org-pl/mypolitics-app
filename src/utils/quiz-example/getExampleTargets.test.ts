import { describe, expect, it } from "vitest";

import { createResultModule } from "@/utils/vitest/results/createResultModule";

import { getExampleTargets } from "./getExampleTargets";

describe("getExampleTargets()", () => {
  describe("given a quiz with a header", () => {
    it("returns the header's orientations", () => {
      expect(
        getExampleTargets({
          resultModules: [
            createResultModule("ranking", "horizontal_bar", {
              orientationIds: ["p"],
            }),
            createResultModule("header", "header", {
              orientationIds: ["a", "b"],
            }),
          ],
        }),
      ).toEqual(["a", "b"]);
    });
  });

  describe("given a quiz without a header", () => {
    it("returns the identities' orientations, or else the first ranking's", () => {
      expect(
        getExampleTargets({
          resultModules: [
            createResultModule("ranking", "horizontal_bar", {
              orientationIds: ["p"],
            }),
            createResultModule("identity", "archetype", {
              orientationIds: ["i"],
            }),
          ],
        }),
      ).toEqual(["i"]);
      expect(
        getExampleTargets({
          resultModules: [
            createResultModule("ranking", "horizontal_bar", {
              orientationIds: ["p", "q"],
            }),
          ],
        }),
      ).toEqual(["p", "q"]);
    });
  });

  describe("given a quiz whose modules name no orientation", () => {
    it("returns none", () => {
      expect(
        getExampleTargets({
          resultModules: [createResultModule("t", "traits")],
        }),
      ).toEqual([]);
    });
  });
});
