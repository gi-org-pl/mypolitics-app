import { describe, expect, it } from "vitest";

import { PLACEHOLDER_ORIENTATIONS } from "@/constants/illustration";
import { createOrientation } from "@/utils/vitest/createOrientation";

import { getLearnPeople } from "./getLearnPeople";

describe("getLearnPeople()", () => {
  describe("given a quiz with several identities", () => {
    it("takes its first three identities", () => {
      const orientations = [
        createOrientation("ideology", "Liberalizm"),
        ...["a", "b", "c", "d"].map((id) =>
          createOrientation(id, id, { type: "identity" }),
        ),
      ];

      expect(getLearnPeople({ orientations }).map(({ id }) => id)).toEqual([
        "a",
        "b",
        "c",
      ]);
    });
  });

  describe("given a quiz with hidden identities", () => {
    it("leaves them out, as the gallery does", () => {
      const orientations = [
        createOrientation("a", "a", { type: "identity", isHidden: true }),
        createOrientation("b", "b", { type: "identity" }),
      ];

      expect(getLearnPeople({ orientations }).map(({ id }) => id)).toEqual([
        "b",
        PLACEHOLDER_ORIENTATIONS.purple.id,
        PLACEHOLDER_ORIENTATIONS.green.id,
      ]);
    });
  });

  describe("given a quiz without identities", () => {
    it("takes the brand's placeholder people", () => {
      expect(getLearnPeople({ orientations: [] })).toEqual([
        PLACEHOLDER_ORIENTATIONS.purple,
        PLACEHOLDER_ORIENTATIONS.green,
        PLACEHOLDER_ORIENTATIONS.blue,
      ]);
    });
  });
});
