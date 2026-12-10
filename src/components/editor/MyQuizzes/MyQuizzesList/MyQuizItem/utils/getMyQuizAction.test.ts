import { describe, expect, it } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { getMyQuizAction } from "./getMyQuizAction";

describe("getMyQuizAction()", () => {
  describe.each(["draft", "in-review"] as const)(
    "given a draft of this browser (%s)",
    (status) => {
      it("opens it in the editor", () => {
        expect(getMyQuizAction(createMyQuiz({ id: "d1", status }))).toEqual({
          kind: "open",
          to: "/editor/d1",
        });
      });
    },
  );

  describe.each(["draft", "returned", "rejected", "removed"] as const)(
    "given a quiz of the account to work on (%s)",
    (status) => {
      it("copies it into this browser first", () => {
        expect(
          getMyQuizAction(
            createMyQuiz({ id: "a1", source: "account", status }),
          ),
        ).toEqual({ kind: "copy", quizId: "a1" });
      });
    },
  );

  describe.each(["in-review", "published", "unlisted", "replaced"] as const)(
    "given a quiz of the account that is %s",
    (status) => {
      it("has nothing to open", () => {
        expect(
          getMyQuizAction(createMyQuiz({ source: "account", status })),
        ).toBeUndefined();
      });
    },
  );
});
