import { describe, expect, it } from "vitest";

import type { ResultModuleDraft } from "@/types/quiz-draft";

import { createTestDraft, MODULE_ID } from "../quizDraft.fixtures";
import { setModuleValue } from "./setModuleValue";

const withModule = (type: string, values: ResultModuleDraft["values"] = []) => {
  const base = createTestDraft();

  return {
    ...base,
    resultModules: [{ ...base.resultModules[0], type, values }],
  };
};

describe("setModuleValue()", () => {
  describe("given a key the type reads and a value it takes", () => {
    it("writes it", () => {
      const draft = setModuleValue(
        withModule("single_axis"),
        MODULE_ID,
        "marker",
        70,
      );

      expect(draft.resultModules[0].values).toEqual([
        { key: "marker", value: 70 },
      ]);
    });

    it("replaces the value the key held and keeps the other keys", () => {
      const base = withModule("single_axis", [
        { key: "marker", value: 50 },
        { key: "description", value: { pl: "Opis" } },
      ]);

      const draft = setModuleValue(base, MODULE_ID, "marker", "none");

      expect(draft.resultModules[0].values).toEqual([
        { key: "description", value: { pl: "Opis" } },
        { key: "marker", value: "none" },
      ]);
    });
  });

  describe("given a value the key refuses", () => {
    it("leaves the module as it was", () => {
      const base = withModule("single_axis");

      expect(
        setModuleValue(base, MODULE_ID, "marker", 150).resultModules[0],
      ).toBe(base.resultModules[0]);
    });
  });

  describe("given a key the type does not read", () => {
    it("leaves the module as it was", () => {
      const base = withModule("single_axis");

      expect(
        setModuleValue(base, MODULE_ID, "visibleRows", 3).resultModules[0],
      ).toBe(base.resultModules[0]);
    });
  });

  describe("given an id no module has", () => {
    it("returns the draft unchanged", () => {
      const base = withModule("single_axis");

      expect(setModuleValue(base, "missing", "marker", 70)).toBe(base);
    });
  });
});
