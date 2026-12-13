import { describe, expect, it } from "vitest";

import type { OrientationFormValues } from "@/types/editor";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { toOrientationFormLook } from "@/utils/quiz-draft/toOrientationFormLook";

import { addOrientation } from "./addOrientation";

const NEW_VALUES: OrientationFormValues = {
  name: "Niskie podatki",
  kind: "value",
  color: 22,
  description: "Mniej podatków",
  fullDescription: "",
  website: "",
  ...toOrientationFormLook([]),
};

describe("addOrientation()", () => {
  describe("given the values of a new orientation", () => {
    const next = addOrientation(createTestDraft(), "new-id", NEW_VALUES, "pl");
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
      expect(added?.config?.[0]).toEqual({ key: "color", value: 22 });
    });

    it("writes its icon, the best match for the name, and no avatar", () => {
      expect(added?.config).toContainEqual({ key: "icon", value: "fa-coins" });
      expect(added?.config.some(({ key }) => key.startsWith("avatar."))).toBe(
        false,
      );
    });
  });

  describe("given a new orientation drawn as a figure", () => {
    it("writes the avatar, its symbol left to the name, and no icon", () => {
      const next = addOrientation(
        createTestDraft(),
        "new-id",
        {
          ...NEW_VALUES,
          look: "avatar",
          avatar: { ...NEW_VALUES.avatar, style: "04" },
        },
        "pl",
      );
      const keys = next.orientations.at(-1)?.config.map(({ key }) => key);

      expect(next.orientations.at(-1)?.config).toContainEqual({
        key: "avatar.style",
        value: "04",
      });
      expect(keys).toContain("avatar.preset");
      expect(keys).not.toContain("avatar.symbol");
      expect(keys).not.toContain("icon");
    });
  });
});
