import { describe, expect, it } from "vitest";

import { createAdminQuiz } from "./createAdminQuiz.fixtures";
import { getAdminQuizGaps } from "./getAdminQuizGaps";

describe("getAdminQuizGaps()", () => {
  describe("given a quiz without an address and a topic", () => {
    it("lacks both", () => {
      expect(
        getAdminQuizGaps(createAdminQuiz({ slugs: [], topics: [] })),
      ).toEqual(["address", "topic"]);
    });

    it("lacks nothing once it is closed", () => {
      expect(
        getAdminQuizGaps(
          createAdminQuiz({ status: "REJECTED", slugs: [], topics: [] }),
        ),
      ).toEqual([]);
    });
  });

  describe("given an address it takes over", () => {
    it("does not lack one", () => {
      expect(
        getAdminQuizGaps(
          createAdminQuiz({ slugs: [], takenOverSlugs: ["budzet"] }),
        ),
      ).toEqual([]);
    });
  });

  describe("given a complete quiz", () => {
    it("lacks nothing", () => {
      expect(getAdminQuizGaps(createAdminQuiz())).toEqual([]);
    });
  });
});
