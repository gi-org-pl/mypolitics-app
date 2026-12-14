import { describe, expect, it } from "vitest";

import type { SurveyAxis } from "@/types/survey";

import { toDraftAxis } from "./toDraftAxis";

const axis: SurveyAxis = {
  id: "00000000-0000-4000-8000-0000000000f1",
  name: "Gospodarka",
  type: "compass_x_axis",
  description: "Opis",
  negativeOrientationIds: ["a"],
  positiveOrientationIds: ["b", "c"],
  categoryName: "Ekonomia",
  isMain: true,
};
const categories = [
  {
    id: "00000000-0000-4000-8000-0000000000c1",
    name: "Ekonomia",
    weight: 1,
    isHidden: false,
  },
];

describe("toDraftAxis()", () => {
  describe("given an axis with a packed category and lead mark", () => {
    it("finds the category, marks the lead, and puts the negative side at the start", () => {
      expect(toDraftAxis({ pl: axis }, "pl", categories, 1)).toEqual({
        id: axis.id,
        kind: "compass_x",
        position: 1,
        categoryId: categories[0].id,
        sides: { start: ["a"], end: ["b", "c"] },
        config: [{ key: "groupLead", value: true }],
        copies: [
          { key: "name", lang: "pl", value: "Gospodarka" },
          { key: "description", lang: "pl", value: "Opis" },
        ],
      });
    });
  });

  describe("given an axis of a type the draft does not know, in no category", () => {
    it("keeps the type as it is and has no category", () => {
      const draft = toDraftAxis(
        {
          pl: {
            ...axis,
            type: "spiral",
            categoryName: undefined,
            isMain: false,
          },
        },
        "pl",
        categories,
        0,
      );

      expect([draft.kind, draft.categoryId, draft.config]).toEqual([
        "spiral",
        null,
        [],
      ]);
    });
  });

  describe("given an axis that names its category by id", () => {
    it("takes the id, even when another category has the same name", () => {
      const other = "00000000-0000-4000-8000-0000000000c2";

      expect(
        toDraftAxis(
          { pl: { ...axis, categoryId: other, categoryName: "Ekonomia" } },
          "pl",
          [...categories, { ...categories[0], id: other }],
          0,
        ).categoryId,
      ).toBe(other);
    });
  });
});
