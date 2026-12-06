import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { addOrientation } from "./addOrientation";

describe("addOrientation()", () => {
  describe("given the values of a new orientation", () => {
    const next = addOrientation(
      createTestDraft(),
      "new-id",
      {
        name: "Niskie podatki",
        kind: "value",
        color: 22,
        description: "Mniej podatków",
        fullDescription: "",
        website: "",
      },
      "pl",
    );
    const added = next.orientations.at(-1);

    it("adds it at the end of the list", () => {
      expect(next.orientations).toHaveLength(3);
      expect(added).toMatchObject({
        id: "new-id",
        kind: "value",
        position: 2,
        linkedOrientationIds: [],
      });
    });

    it("writes only the fields that were filled in", () => {
      expect(added?.copies).toEqual([
        { key: "name", lang: "pl", value: "Niskie podatki" },
        { key: "description", lang: "pl", value: "Mniej podatków" },
      ]);
      expect(added?.config).toEqual([{ key: "color", value: 22 }]);
    });
  });
});
