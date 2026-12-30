import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { setAnswerEffects } from "@/utils/quiz-draft/operations/setAnswerEffects";

import { getBuildResult } from "./getBuildResult";
import { toBuildDraft } from "./toBuildDraft";

const draft = toBuildDraft(
  getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead.draft,
);

const getRanking = (source: typeof draft) =>
  getBuildResult(source).modules.flatMap((module) =>
    module.type === "horizontal_bar" && "entries" in module
      ? module.entries
      : [],
  );

describe("getBuildResult()", () => {
  describe("given the example with its own matching", () => {
    it("has a header and a value for every result", () => {
      expect(getBuildResult(draft).header).toBeDefined();
      expect(getRanking(draft)).toHaveLength(draft.orientations.length);
    });
  });

  describe("given a matching that was changed", () => {
    it("computes another result", () => {
      const [question] = draft.questions;
      const [answer] = question.answers;
      const changed = setAnswerEffects(draft, question.id, answer.id, []);

      expect(getRanking(changed)).not.toEqual(getRanking(draft));
    });
  });
});
