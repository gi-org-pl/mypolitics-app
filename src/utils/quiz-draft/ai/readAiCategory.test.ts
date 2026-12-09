import { describe, expect, it } from "vitest";

import { createTestContext } from "./aiReply.fixtures";
import { readAiCategory } from "./readAiCategory";

describe("readAiCategory()", () => {
  describe("given a category of the reply", () => {
    it("answers it with its new id and keys", () => {
      expect(
        readAiCategory(
          {
            id: "transport",
            copies: [{ key: "name", value: "Transport" }],
            config: [{ key: "importance", value: 2 }],
          },
          1,
          createTestContext({ categories: { transport: "c-1" } }),
        ),
      ).toEqual({
        id: "c-1",
        position: 1,
        config: [{ key: "importance", value: 2 }],
        copies: [{ key: "name", lang: "pl", value: "Transport" }],
      });
    });
  });

  describe("given something that is not an object", () => {
    it("reports it and answers nothing", () => {
      const context = createTestContext();

      expect(readAiCategory(["Transport"], 0, context)).toBeUndefined();
      expect(context.problems[0]).toMatchObject({
        code: "invalid-field",
        place: { list: "categories", index: 0 },
      });
    });
  });
});
