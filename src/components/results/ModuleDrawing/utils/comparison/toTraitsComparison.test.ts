import { describe, expect, it } from "vitest";
import { FRIEND } from "@/utils/result-modules/modulesComparison.fixtures";
import {
  findFriendModule,
  findModule,
} from "@/utils/result-modules/resolvedModules.fixtures";
import { toTraitsComparison } from "./toTraitsComparison";

const other = findFriendModule("traits");

describe("toTraitsComparison()", () => {
  describe("given the traits of the other result", () => {
    it("hands the traits the other side earned, not the ones the taker did", () => {
      expect(findModule("traits").earnedIds).toEqual(["brave"]);
      expect(toTraitsComparison(other, FRIEND)).toEqual({
        orientation: FRIEND,
        earnedIds: ["calm"],
      });
    });
  });

  describe("given an other side that earned none", () => {
    it("hands none", () => {
      expect(toTraitsComparison({ ...other, earnedIds: [] }, FRIEND)).toEqual({
        orientation: FRIEND,
        earnedIds: [],
      });
    });
  });

  describe("given an other side whose traits are not known", () => {
    it("hands nothing, so that the module is drawn for the taker alone", () => {
      expect(
        toTraitsComparison({ ...other, earnedIds: undefined }, FRIEND),
      ).toBeUndefined();
    });
  });
});
