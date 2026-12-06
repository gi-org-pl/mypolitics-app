import { describe, expect, it } from "vitest";

import {
  createTestDraft,
  ORIENTATION_A,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { toListedOrientation } from "./toListedOrientation";

describe("toListedOrientation()", () => {
  describe("given an orientation of the draft", () => {
    it("takes its name, picture and colour", () => {
      const [orientation] = createTestDraft().orientations;

      expect(
        toListedOrientation(
          {
            ...orientation,
            config: [
              ...orientation.config,
              { key: "image", value: "https://example.com/a.png" },
            ],
          },
          "pl",
        ),
      ).toEqual({
        id: ORIENTATION_A,
        name: "Miasto pieszych",
        imageUrl: "https://example.com/a.png",
        color: "#4E8EAC",
      });
    });
  });
});
