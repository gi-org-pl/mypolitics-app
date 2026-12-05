import { describe, expect, it } from "vitest";

import { toForms } from "./toForms";

describe("toForms()", () => {
  describe("given one form or both", () => {
    it("returns them", () => {
      expect(toForms("Rowerzysta", "Rowerzystka")).toEqual({
        masculine: "Rowerzysta",
        feminine: "Rowerzystka",
      });
      expect(toForms(undefined, "Rowerzystka")).toEqual({
        masculine: undefined,
        feminine: "Rowerzystka",
      });
    });
  });

  describe("given neither", () => {
    it("returns nothing", () => {
      expect(toForms()).toBeUndefined();
      expect(toForms("", "")).toBeUndefined();
    });
  });
});
