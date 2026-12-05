import { describe, expect, it } from "vitest";

import {
  IMPORTANCE_OPTIONS,
  IMPORTANCE_TOLERANCE,
} from "../CategoryImportance.constants";
import { findImportanceOption } from "./findImportanceOption";

describe("findImportanceOption()", () => {
  describe("given a preset, also with another last digit", () => {
    it("returns it", () => {
      expect(
        findImportanceOption(2, IMPORTANCE_OPTIONS, IMPORTANCE_TOLERANCE)?.id,
      ).toBe("2");
      expect(
        findImportanceOption(
          0.666_666_666_7,
          IMPORTANCE_OPTIONS,
          IMPORTANCE_TOLERANCE,
        )?.id,
      ).toBe("2/3");
    });
  });

  describe("given another value", () => {
    it("returns nothing", () => {
      expect(
        findImportanceOption(1.25, IMPORTANCE_OPTIONS, IMPORTANCE_TOLERANCE),
      ).toBeUndefined();
    });
  });
});
