import { describe, expect, it } from "vitest";

import { createTestContext, testId } from "./aiReply.fixtures";
import { readAiOrientation } from "./readAiOrientation";

const IDS = { orientations: { piesi: "o-1", kierowcy: "o-2" } };

describe("readAiOrientation()", () => {
  describe("given an orientation of the reply", () => {
    it("answers it with its new id, kind, links and keys", () => {
      expect(
        readAiOrientation(
          {
            id: "piesi",
            kind: "pole",
            linkedOrientationIds: ["kierowcy"],
            copies: [{ key: "name", value: "Miasto pieszych" }],
            config: [{ key: "color", value: "#3E9B5B" }],
          },
          0,
          createTestContext(IDS),
        ),
      ).toEqual({
        id: "o-1",
        kind: "pole",
        position: 0,
        linkedOrientationIds: ["o-2"],
        config: [{ key: "color", value: "#3E9B5B" }],
        copies: [{ key: "name", lang: "pl", value: "Miasto pieszych" }],
      });
    });
  });

  describe("given one without a kind or an id", () => {
    it("is of the kind other, with a fresh id", () => {
      expect(readAiOrientation({}, 3, createTestContext())).toEqual({
        id: testId(1),
        kind: "other",
        position: 3,
        linkedOrientationIds: [],
        config: [],
        copies: [],
      });
    });
  });

  describe("given a kind the editor does not know", () => {
    it("reports it", () => {
      const context = createTestContext();

      readAiOrientation({ kind: "party" }, 1, context);

      expect(context.problems).toEqual([
        {
          code: "unknown-value",
          place: { list: "orientations", index: 1 },
          field: "kind",
          value: "party",
        },
      ]);
    });
  });

  describe("given a link to an orientation the reply does not have", () => {
    it("reports it", () => {
      const context = createTestContext(IDS);

      readAiOrientation({ linkedOrientationIds: ["rowery"] }, 0, context);

      expect(context.problems[0]).toMatchObject({
        code: "unknown-orientation",
        field: "linkedOrientationIds",
        value: "rowery",
      });
    });
  });

  describe("given something that is not an object", () => {
    it("reports it and answers nothing", () => {
      const context = createTestContext();

      expect(readAiOrientation("Miasto", 0, context)).toBeUndefined();
      expect(context.problems).toHaveLength(1);
    });
  });
});
