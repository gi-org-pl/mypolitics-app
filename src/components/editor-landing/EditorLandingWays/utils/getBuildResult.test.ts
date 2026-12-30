import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { CLEAR_LEAD } from "@/constants/editor-landing-quizzes.fixtures";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { setAnswerEffects } from "@/utils/quiz-draft/operations/setAnswerEffects";

import { sortRankedEntries } from "@/utils/result-modules/orientations/sortRankedEntries";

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

  describe.each(Object.entries(EDITOR_LANDING_QUIZZES))(
    "given the whole quiz of the %s' page",
    (_, quizzes) => {
      it("ends in one result, clearly ahead of the next one", () => {
        const source = toBuildDraft(getLandingQuizzes(quizzes).lead.draft);
        const [first, second] = sortRankedEntries(getRanking(source));

        expect(getBuildResult(source).header?.orientation?.id).toBe(
          first.orientation?.id,
        );
        expect(first.value).toBeGreaterThanOrEqual(
          (second.value ?? 0) + CLEAR_LEAD,
        );
      });
    },
  );

  describe("given a matching that was changed", () => {
    it("computes another result", () => {
      const [question] = draft.questions;
      const [answer] = question.answers;
      const changed = setAnswerEffects(draft, question.id, answer.id, []);

      expect(getRanking(changed)).not.toEqual(getRanking(draft));
    });
  });
});
