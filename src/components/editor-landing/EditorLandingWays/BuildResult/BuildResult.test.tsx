import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EDITOR_LANDING_QUIZZES } from "@/constants/editor-landing-quizzes";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { setAnswerEffects } from "@/utils/quiz-draft/operations/setAnswerEffects";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { toBuildDraft } from "../utils/toBuildDraft";
import { BuildResult } from "./BuildResult";

const draft = toBuildDraft(
  getLandingQuizzes(EDITOR_LANDING_QUIZZES.teachers).lead.draft,
);

describe("<BuildResult />", () => {
  describe("given the draft", () => {
    it("is marked as an example and shows the result under a heading of the third level", () => {
      renderWithI18n(<BuildResult draft={draft} isShown />);

      expect(screen.getByText("Przykładowy wynik")).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
    });
  });

  describe("given a quiz whose answers lead nowhere", () => {
    it("says that nothing matches", () => {
      const cleared = draft.questions.reduce(
        (source, { id, answers }) =>
          answers.reduce(
            (current, answer) => setAnswerEffects(current, id, answer.id, []),
            source,
          ),
        draft,
      );

      renderWithI18n(<BuildResult draft={cleared} isShown />);

      expect(
        screen.getByRole("heading", { level: 3, name: "Brak dopasowania" }),
      ).toBeInTheDocument();
    });
  });

  describe("given a result page that is not there yet", () => {
    it("keeps its bars at zero, so they grow when it is added", () => {
      const { unmount } = renderWithI18n(
        <BuildResult draft={draft} isShown={false} />,
      );

      expect(screen.getAllByText("0%")).toHaveLength(draft.orientations.length);

      unmount();
      renderWithI18n(<BuildResult draft={draft} isShown />);

      expect(screen.queryAllByText("0%").length).toBeLessThan(
        draft.orientations.length,
      );
    });
  });
});
