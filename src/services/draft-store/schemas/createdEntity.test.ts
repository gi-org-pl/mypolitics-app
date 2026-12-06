import { describe, expect, it } from "vitest";

import { createdEntitySchema } from "./createdEntity";

describe("createdEntitySchema", () => {
  describe("given the answer to a write that made something", () => {
    it("keeps the id and drops the rest", () => {
      expect(createdEntitySchema.parse({ id: "s1", title: "x" })).toEqual({
        id: "s1",
      });
    });
  });

  describe("given an answer without a usable id", () => {
    it.each([{}, { id: "" }, { id: 7 }, null])("fails for %j", (data) => {
      expect(createdEntitySchema.safeParse(data).success).toBe(false);
    });
  });
});
