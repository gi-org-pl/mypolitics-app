import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { QuizExamplePoster } from "./QuizExamplePoster";

const examples = getQuizExamples(identityResultQuiz, "mypolitics");
const [example] = examples;
const other = examples.find(({ leader }) => leader?.id !== example.leader?.id);

const getModuleIds = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("[data-column] > *")).length;

describe("<QuizExamplePoster />", () => {
  describe("on a wide screen", () => {
    it("shows the header without its tabs and the leading modules, with nothing to unfold", () => {
      const { container } = renderWithI18n(
        <QuizExamplePoster resolved={example.resolved} isPhone={false} />,
      );

      expect(
        screen.getAllByRole("heading", {
          level: 3,
          name: example.leader?.name,
        })[0],
      ).toBeInTheDocument();
      expect(container.firstElementChild?.className).toContain(
        "[&_[role=tablist]]:hidden",
      );
      expect(getModuleIds(container)).toBe(3);
      expect(
        screen.queryByRole("button", { name: "Pokaż cały wynik" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("on a phone", () => {
    it("shows the short modules first and opens the rest in place", () => {
      const { container } = renderWithI18n(
        <QuizExamplePoster resolved={example.resolved} isPhone />,
      );

      expect(getModuleIds(container)).toBe(2);

      fireEvent.click(screen.getByRole("button", { name: "Pokaż cały wynik" }));

      expect(getModuleIds(container)).toBe(3);
      expect(
        screen.getByRole("button", { name: "Pokaż mniej" }),
      ).toHaveAttribute("aria-expanded", "true");
    });
  });

  describe("when it is given another example", () => {
    it("keeps its modules on screen, so they move to the new values instead of being drawn anew", () => {
      const { container, rerender } = renderWithI18n(
        <QuizExamplePoster resolved={example.resolved} isPhone={false} />,
      );
      const modules = Array.from(
        container.querySelectorAll("[data-column] > *"),
      );

      rerender(
        <I18nProvider i18n={i18n}>
          <QuizExamplePoster
            resolved={other?.resolved ?? example.resolved}
            isPhone={false}
          />
        </I18nProvider>,
      );

      expect(
        Array.from(container.querySelectorAll("[data-column] > *")),
      ).toEqual(modules);
      expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent(
        other?.leader?.name ?? "",
      );
    });
  });
});
