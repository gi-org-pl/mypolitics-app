import { describe, expect, it } from "vitest";

import {
  AXIS_ID,
  createTestDraft,
  MODULE_ID,
  ORIENTATION_A,
  ORIENTATION_B,
} from "../quizDraft.fixtures";
import { setModuleReferences } from "./setModuleReferences";

describe("setModuleReferences()", () => {
  describe("given orientation ids the draft has", () => {
    it("sets them in the given order", () => {
      const draft = setModuleReferences(
        createTestDraft(),
        MODULE_ID,
        "orientationIds",
        [ORIENTATION_B, ORIENTATION_A],
      );

      expect(draft.resultModules[0].orientationIds).toEqual([
        ORIENTATION_B,
        ORIENTATION_A,
      ]);
    });
  });

  describe("given an unknown id and an id given twice", () => {
    it("leaves out the unknown one and the repeat", () => {
      const draft = setModuleReferences(
        createTestDraft(),
        MODULE_ID,
        "orientationIds",
        [ORIENTATION_A, "unknown", ORIENTATION_A],
      );

      expect(draft.resultModules[0].orientationIds).toEqual([ORIENTATION_A]);
    });
  });

  describe("given axis ids", () => {
    it("checks them against the axes and not the orientations", () => {
      const draft = setModuleReferences(
        createTestDraft(),
        MODULE_ID,
        "axisIds",
        [AXIS_ID, ORIENTATION_A],
      );

      expect(draft.resultModules[0].axisIds).toEqual([AXIS_ID]);
      expect(draft.resultModules[0].orientationIds).toEqual([
        ORIENTATION_A,
        ORIENTATION_B,
      ]);
    });
  });

  describe("given an empty list", () => {
    it("empties the references", () => {
      const draft = setModuleReferences(
        createTestDraft(),
        MODULE_ID,
        "orientationIds",
        [],
      );

      expect(draft.resultModules[0].orientationIds).toEqual([]);
    });
  });

  describe("given an id no module has", () => {
    it("returns the draft unchanged", () => {
      const base = createTestDraft();

      expect(setModuleReferences(base, "missing", "axisIds", [AXIS_ID])).toBe(
        base,
      );
    });
  });
});
