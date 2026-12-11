import { describe, expect, it } from "vitest";

import { inUseConflictSchema } from "./inUseConflict";

describe("inUseConflictSchema", () => {
  describe("given the refusal to remove an orientation an axis uses", () => {
    it("reads what uses it", () => {
      expect(
        inUseConflictSchema.parse({
          statusCode: 409,
          message: "Orientation is still used by questions or axes.",
          context: { questionIds: [], axisIds: ["a1"] },
        }),
      ).toEqual({ context: { questionIds: [], axisIds: ["a1"] } });
    });
  });

  describe("given the refusal to remove a category a question uses", () => {
    it("reads the questions only", () => {
      expect(
        inUseConflictSchema.parse({ context: { questionIds: ["q1"] } }),
      ).toEqual({ context: { questionIds: ["q1"] } });
    });
  });

  describe("given another conflict", () => {
    it.each([
      { statusCode: 409, message: "Only a draft can be edited." },
      { context: { id: "o1" } },
      { context: { questionIds: "q1" } },
      null,
    ])("fails for %j", (data) => {
      expect(inUseConflictSchema.safeParse(data).success).toBe(false);
    });
  });
});
