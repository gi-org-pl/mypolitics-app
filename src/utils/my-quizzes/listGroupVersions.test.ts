import { describe, expect, it } from "vitest";

import { listGroupVersions } from "./listGroupVersions";
import { createMyQuiz } from "./myQuizzes.fixtures";

describe("listGroupVersions()", () => {
  describe("given a quiz with earlier versions", () => {
    it("lists the newest first and the others after it", () => {
      const [third, second, first] = ["3", "2", "1"].map((id) =>
        createMyQuiz({ id }),
      );

      expect(
        listGroupVersions({ front: third, earlier: [second, first] }),
      ).toEqual([third, second, first]);
    });
  });
});
