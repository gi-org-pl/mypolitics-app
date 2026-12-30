import { useLingui } from "@lingui/react/macro";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import type { QuizDraft } from "@/types/quiz-draft";
import { toOrientationGroups } from "@/utils/editor/toOrientationGroups";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { readText } from "@/utils/quiz-draft/to-app/readText";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toBuildDraft } from "../utils/toBuildDraft";
import { BuildQuestion } from "./BuildQuestion";

const draft = toBuildDraft(
  getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead.draft,
);
const readQuestion = ({ questions }: QuizDraft) =>
  readText(questions[0].copies, "text", "pl", "pl") ?? "";

const Question = ({ onChange }: { onChange: (draft: QuizDraft) => void }) => {
  const { i18n } = useLingui();

  return (
    <BuildQuestion
      draft={draft}
      groups={toOrientationGroups(draft, i18n)}
      onChange={onChange}
    />
  );
};

const renderQuestion = () => {
  const onChange = vi.fn<(draft: QuizDraft) => void>();
  renderWithI18n(<Question onChange={onChange} />);

  return onChange;
};

describe("<BuildQuestion />", () => {
  describe("given the draft", () => {
    it("is its first question of all of them, with its text to type over", () => {
      renderQuestion();

      expect(
        screen.getByText(`Pytanie 1 z ${draft.questions.length}`),
      ).toBeInTheDocument();
      expect(screen.getByDisplayValue(readQuestion(draft))).toBeInTheDocument();
    });
  });

  describe("when the text is typed over", () => {
    it("gives the draft with the new text", () => {
      const onChange = renderQuestion();
      fireEvent.change(screen.getByDisplayValue(readQuestion(draft)), {
        target: { value: "Czy warto?" },
      });

      expect(readQuestion(onChange.mock.calls[0][0])).toBe("Czy warto?");
    });
  });
});
