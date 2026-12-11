import { describe, expect, it } from "vitest";

import { moduleQuizContext } from "@/utils/result-modules/resolveResult.fixtures";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

import { toCompassAxis } from "./toCompassAxis";

describe("toCompassAxis()", () => {
  describe("given an axis with a shown orientation on either side", () => {
    it("resolves it as any axis, with the shown orientations of each side", () => {
      const axis = createSurveyAxis(
        "compass-x",
        ["secret", "left", "green"],
        ["right"],
        { name: "gospodarczo", type: "compass_x_axis" },
      );

      expect(toCompassAxis(axis, moduleQuizContext)).toMatchObject({
        id: "compass-x",
        name: "gospodarczo",
        start: { orientation: { id: "left" }, value: 80 },
        end: { orientation: { id: "right" }, value: 0 },
        members: {
          start: [
            { orientation: { id: "left" }, value: 100, pull: 60 },
            { orientation: { id: "green" }, value: 100, pull: 20 },
          ],
          end: [{ orientation: { id: "right" }, value: 0, pull: 0 }],
        },
      });
    });
  });

  describe("given an axis with no shown orientation on a side", () => {
    it("returns nothing", () => {
      const axis = createSurveyAxis("one-sided", ["left"], ["secret"]);

      expect(toCompassAxis(axis, moduleQuizContext)).toBeUndefined();
    });
  });
});
