import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import {
  createEmptyQuiz,
  createReadySampleQuiz,
} from "@/utils/quiz-draft/sampleQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartAiPreview } from "./StartAiPreview";

const part = (name: string) => screen.getByRole("group", { name });

describe("<StartAiPreview />", () => {
  describe("given the quiz a reply became", () => {
    it("is a region with the quiz's title as its heading", () => {
      renderWithI18n(
        <StartAiPreview draft={createReadySampleQuiz()} skipped={0} />,
      );

      const region = screen.getByRole("region", {
        name: "Podgląd quizu z odpowiedzi AI",
      });

      expect(
        within(region).getByRole("heading", { level: 3 }),
      ).toHaveTextContent("Jakie miasto chcesz?");
    });

    it("shows the orientations as the editor's read-only pills, and how many more", () => {
      renderWithI18n(
        <StartAiPreview draft={createReadySampleQuiz()} skipped={0} />,
      );

      const pills = within(part("Orientacje")).getAllByTestId(
        "orientation-pill",
      );

      expect(pills).toHaveLength(12);
      expect(pills[0]).toHaveAttribute("data-variant", "readOnly");
      expect(part("Orientacje")).toHaveTextContent("i jeszcze 8");
    });

    it("lists the first questions in order, and how many more", () => {
      renderWithI18n(
        <StartAiPreview draft={createReadySampleQuiz()} skipped={0} />,
      );

      const questions = within(part("Pytania")).getAllByRole("listitem");

      expect(questions).toHaveLength(3);
      expect(questions[0]).toHaveTextContent(
        "Centrum miasta powinno być zamknięte dla samochodów w weekendy.",
      );
      expect(part("Pytania")).toHaveTextContent("i jeszcze 3");
    });

    it("names the result modules", () => {
      renderWithI18n(
        <StartAiPreview draft={createReadySampleQuiz()} skipped={0} />,
      );

      expect(within(part("Wyniki")).getAllByRole("listitem")).toHaveLength(8);
      expect(part("Wyniki")).toHaveTextContent("Ranking");
    });

    it("says nothing was left out when nothing was", () => {
      renderWithI18n(
        <StartAiPreview draft={createReadySampleQuiz()} skipped={0} />,
      );

      expect(screen.queryByText(/Pominięto/)).toBeNull();
    });
  });

  describe("given settings left out", () => {
    it("says how many", () => {
      renderWithI18n(
        <StartAiPreview draft={createReadySampleQuiz()} skipped={2} />,
      );

      expect(screen.getByText(/Pominięto 2 ustawienia/)).toBeVisible();
    });
  });

  describe("given a quiz with no title and nothing in it", () => {
    it("says so, with a dash for each part", () => {
      renderWithI18n(
        <StartAiPreview
          draft={{ ...createEmptyQuiz(), copies: [] }}
          skipped={0}
        />,
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "Quiz bez tytułu",
      );
      for (const name of ["Orientacje", "Pytania", "Wyniki"]) {
        expect(part(name)).toHaveTextContent(`${name}-`);
      }
    });
  });

  describe("given a question without text", () => {
    it("names it as one", () => {
      const quiz = createReadySampleQuiz();

      quiz.questions[0].copies = [];
      renderWithI18n(<StartAiPreview draft={quiz} skipped={0} />);

      expect(
        within(part("Pytania")).getAllByRole("listitem")[0],
      ).toHaveTextContent("Pytanie bez treści");
    });
  });
});
