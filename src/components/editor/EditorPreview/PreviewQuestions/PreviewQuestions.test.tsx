import { act, fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Survey } from "@/types/survey";
import { createLocalSessionStore } from "@/utils/survey/session/createLocalSessionStore";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { PreviewQuestions } from "./PreviewQuestions";

const survey: Survey = createSurvey();

const renderQuestions = () => {
  const store = createLocalSessionStore(survey);
  const onShowResult = vi.fn();

  renderWithI18n(
    <PreviewQuestions
      survey={survey}
      store={store}
      onShowResult={onShowResult}
    />,
  );

  return { store, onShowResult };
};

describe("<PreviewQuestions />", () => {
  describe("given a quiz", () => {
    it("lists the questions in order, with their number", () => {
      renderQuestions();

      const items = within(screen.getByRole("list")).getAllByRole("listitem");

      expect(items).toHaveLength(survey.questions.length);
      expect(items[0]).toHaveTextContent("Podatki powinny być niższe.");
      expect(items[4]).toHaveTextContent(survey.questions[4].text);
      expect(items[1]).toHaveTextContent("2");
    });

    it("counts the questions in the heading", () => {
      renderQuestions();

      expect(
        screen.getByRole("heading", {
          name: new RegExp(`^Pytania\\s*${survey.questions.length}$`),
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given a session in its categories", () => {
    it("marks no question", () => {
      renderQuestions();

      for (const item of screen.getAllByRole("listitem")) {
        expect(item).not.toHaveAttribute("aria-current");
      }
    });
  });

  describe("given a session in its questions", () => {
    it("marks the first question that is not done yet, and moves the mark on", () => {
      const { store } = renderQuestions();

      act(() => store.setState({ phase: "questions", entries: [] }));

      expect(screen.getAllByRole("listitem")[0]).toHaveAttribute(
        "aria-current",
        "step",
      );

      act(() => store.setState({ entries: [{ questionId: "q1" }] }));

      const items = screen.getAllByRole("listitem");

      expect(items[0]).not.toHaveAttribute("aria-current");
      expect(items[1]).toHaveAttribute("aria-current", "step");
    });
  });

  describe("when the button for the results is pressed", () => {
    it("asks for the result of the answers so far", () => {
      const { onShowResult } = renderQuestions();

      fireEvent.click(screen.getByRole("button", { name: "Pokaż wyniki" }));

      expect(onShowResult).toHaveBeenCalledTimes(1);
    });
  });
});
