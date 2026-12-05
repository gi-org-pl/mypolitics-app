import { describe, expect, it } from "vitest";

import { legacyAxisSchema } from "@/services/api/schemas/legacyQuiz";
import { bundleAxisSchema } from "@/services/api/schemas/quizBundle";

import { LEGACY_IDS, legacyQuiz, MOCK_IDS } from "./legacyQuiz.fixtures";
import { toBundleAxis } from "./toBundleAxis";

const axis = legacyAxisSchema.parse(legacyQuiz.axes[0]);
const names = new Map([
  [MOCK_IDS.left, "Lewica"],
  [MOCK_IDS.right, "Prawica"],
]);

describe("toBundleAxis", () => {
  describe("given an axis of the old site", () => {
    it("draws its left pole (`positiveOrientations`) at the start, as the negative side", () => {
      const bundleAxis = toBundleAxis(axis, names);

      expect(axis.positiveOrientations).toBe(LEGACY_IDS.left);
      expect(bundleAxis?.negativeOrientations).toEqual([MOCK_IDS.left]);
      expect(bundleAxis?.positiveOrientations).toEqual([MOCK_IDS.right]);
    });

    it("is the body the API takes, with its own identifier, named and described after its poles", () => {
      const bundleAxis = toBundleAxis(axis, names);

      expect(bundleAxis).toEqual({
        id: MOCK_IDS.axis,
        name: "Lewica-Prawica",
        description: "Lewica-Prawica",
        type: "axis",
        positiveOrientations: [MOCK_IDS.right],
        negativeOrientations: [MOCK_IDS.left],
      });
      expect(bundleAxisSchema.safeParse(bundleAxis).success).toBe(true);
    });
  });

  describe("given an axis with a name and a description", () => {
    it("keeps them, and a compass type", () => {
      expect(
        toBundleAxis(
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
      expect(
        toBundleAxis({ ...axis, type: "compass_y_axis" }, names)?.type,
      ).toBe("compass_y_axis");
    });

    it("describes it by its name when it has no description", () => {
      expect(
        toBundleAxis({ ...axis, name: { pl: "Gospodarka" } }, names)
          ?.description,
      ).toBe("Gospodarka");
    });
  });

  describe("given an axis whose pole the quiz does not have", () => {
    it("is nothing", () => {
      expect(
        toBundleAxis(axis, new Map([[MOCK_IDS.left, "Lewica"]])),
      ).toBeUndefined();
    });
  });

  describe("given an axis of no type, or of a type the API does not know", () => {
    it("is a plain axis", () => {
      expect(toBundleAxis({ ...axis, type: null }, names)?.type).toBe("axis");
      expect(toBundleAxis({ ...axis, type: "radar" }, names)?.type).toBe(
        "axis",
      );
    });
  });
});
