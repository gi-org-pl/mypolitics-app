import { describe, expect, it } from "vitest";

import { readPrioritizedCategoryIds } from "./readPrioritizedCategoryIds";
import { resultResponse } from "./toSurveyResult.fixtures";

describe("readPrioritizedCategoryIds()", () => {
  describe("given the categories as the API sends them", () => {
    it("reads the identifiers in the order sent", () => {
      expect(
        readPrioritizedCategoryIds(resultResponse.prioritizedCategories),
      ).toEqual([
        "e3df1bea-450f-4f64-a3f8-4e23e4c1e622",
        "553441b4-8ce0-45f7-8927-63a76a1c2b23",
      ]);
    });
  });

  describe("given bare identifiers", () => {
    it("reads them as they are", () => {
      expect(readPrioritizedCategoryIds(["economy", "ecology"])).toEqual([
        "economy",
        "ecology",
      ]);
    });
  });

  describe("given a list with items that cannot be read", () => {
    it("drops them and keeps the others in order", () => {
      expect(
        readPrioritizedCategoryIds([
          { name: "No identifier", weight: 2 },
          { id: "economy", name: "Economy", weight: 2 },
          { id: "" },
          "",
          7,
          null,
          { id: 5 },
          "ecology",
        ]),
      ).toEqual(["economy", "ecology"]);
    });

    it("keeps an identifier sent twice once, at its first place", () => {
      expect(
        readPrioritizedCategoryIds(["economy", { id: "ecology" }, "economy"]),
      ).toEqual(["economy", "ecology"]);
    });
  });

  describe("given no list", () => {
    it.each([
      [undefined],
      [null],
      [""],
      ["economy"],
      [7],
      [{}],
      [{ id: "economy" }],
    ])("reads no category when the field is %j", (categories) => {
      expect(readPrioritizedCategoryIds(categories)).toEqual([]);
    });
  });
});
