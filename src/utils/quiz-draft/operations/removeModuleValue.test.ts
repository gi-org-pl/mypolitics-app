import { describe, expect, it } from "vitest";

import { createTestDraft, MODULE_ID } from "../quizDraft.fixtures";
import { removeModuleValue } from "./removeModuleValue";

const withValues = () => {
  const base = createTestDraft();

  return {
    ...base,
    resultModules: [
      {
        ...base.resultModules[0],
        values: [
          { key: "marker", value: 50 },
          { key: "description", value: { pl: "Opis" } },
        ],
      },
    ],
  };
};

describe("removeModuleValue()", () => {
  describe("given a key the module holds", () => {
    it("takes the key out and keeps the others", () => {
      const draft = removeModuleValue(withValues(), MODULE_ID, "marker");

      expect(draft.resultModules[0].values).toEqual([
        { key: "description", value: { pl: "Opis" } },
      ]);
    });
  });

  describe("given a key the module does not hold", () => {
    it("keeps every value", () => {
      const draft = removeModuleValue(withValues(), MODULE_ID, "lowMatch");

      expect(draft.resultModules[0].values).toHaveLength(2);
    });
  });

  describe("given an id no module has", () => {
    it("returns the draft unchanged", () => {
      const base = withValues();

      expect(removeModuleValue(base, "missing", "marker")).toBe(base);
    });
  });
});
