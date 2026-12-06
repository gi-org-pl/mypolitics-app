import { describe, expect, it, vi } from "vitest";

import { createTestDraft, MODULE_ID } from "../quizDraft.fixtures";
import { updateResultModule } from "./updateResultModule";

describe("updateResultModule()", () => {
  describe("given the id of a module", () => {
    it("replaces that module with what the update returns", () => {
      const draft = updateResultModule(
        createTestDraft(),
        MODULE_ID,
        (module) => ({ ...module, position: 7 }),
      );

      expect(draft.resultModules[0].position).toBe(7);
    });
  });

  describe("given an id no module has", () => {
    it("returns the draft itself and does not call the update", () => {
      const base = createTestDraft();
      const update = vi.fn();

      expect(updateResultModule(base, "missing", update)).toBe(base);
      expect(update).not.toHaveBeenCalled();
    });
  });

  describe("given a draft with several modules", () => {
    it("leaves the other modules as they are", () => {
      const base = createTestDraft();
      const other = { ...base.resultModules[0], id: "other" };
      const draft = updateResultModule(
        { ...base, resultModules: [base.resultModules[0], other] },
        MODULE_ID,
        (module) => ({ ...module, position: 3 }),
      );

      expect(draft.resultModules[1]).toBe(other);
    });
  });
});
