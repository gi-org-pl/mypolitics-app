import { describe, expect, it } from "vitest";

import { legacyAxisSchema } from "@/services/api/schemas/legacyQuiz";

import { LEGACY_IDS, legacyQuiz, MOCK_IDS } from "./legacyQuiz.fixtures";
import { toMockAxis } from "./toMockAxis";

const axis = legacyAxisSchema.parse(legacyQuiz.axes[0]);
const names = new Map([
  [MOCK_IDS.left, "Lewica"],
  [MOCK_IDS.right, "Prawica"],
]);

describe("toMockAxis", () => {
  describe("given an axis of the old site", () => {
    it("draws its left pole (`positiveOrientations`) at the start, as the negative side", () => {
      const reply = toMockAxis(axis, names);

      expect(axis.positiveOrientations).toBe(LEGACY_IDS.left);
      expect(reply.negativeOrientations).toEqual([MOCK_IDS.left]);
      expect(reply.positiveOrientations).toEqual([MOCK_IDS.right]);
    });

    it("is the axis as the API sends it", () => {
      expect(toMockAxis(axis, names)).toEqual({
        id: MOCK_IDS.axis,
        name: "Lewica-Prawica",
        type: "axis",
        description: null,
        positiveOrientations: [MOCK_IDS.right],
        negativeOrientations: [MOCK_IDS.left],
      });
    });
  });

  describe("given an axis with a name and a description", () => {
    it("keeps them", () => {
      expect(
        toMockAxis(
          {
            ...axis,
            name: { pl: "Gospodarka" },
            description: { pl: "Oś gospodarcza" },
            type: "compass_x_axis",
          },
          names,
        ),
      ).toMatchObject({
        name: "Gospodarka",
        description: "Oś gospodarcza",
        type: "compass_x_axis",
      });
    });
  });

  describe("given an axis with no name whose pole has none", () => {
    it("has no name", () => {
      expect(toMockAxis(axis, new Map([[MOCK_IDS.left, "Lewica"]])).name).toBe(
        null,
      );
    });
  });

  describe("given an axis with no type", () => {
    it("is a plain axis", () => {
      expect(toMockAxis({ ...axis, type: null }, names).type).toBe("axis");
    });
  });
});
