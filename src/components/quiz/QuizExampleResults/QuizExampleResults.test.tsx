import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizExampleResults } from "./QuizExampleResults";

const examples = getQuizExamples(identityResultQuiz, "mypolitics");
const COLORS = identityResultQuiz.orientations.map(({ color }) => color);

const renderSection = () =>
  renderWithI18n(
    <MemoryRouter>
      <QuizExampleResults
        examples={examples}
        slug="mypolitics"
        colors={COLORS}
        start={{ type: "survey", slug: "mypolitics" }}
      />
    </MemoryRouter>,
  );

const getPosterName = () =>
  // The header comes first; the modules under it have headings of their own.
  screen.getAllByRole("heading", { level: 3 })[0].textContent;

describe("<QuizExampleResults />", () => {
  describe("given the identity quiz", () => {
    it("shows the heading, three chips, the first example and the action", () => {
      renderSection();

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Tak może wyglądać Twój wynik",
        }),
      ).toBeInTheDocument();
      expect(
        within(screen.getByRole("group", { name: "Przykładowe wyniki" }))
          .getAllByRole("button")
          .map((chip) => chip.textContent),
      ).toEqual(examples.map(({ leader }) => leader?.name));
      expect(getPosterName()).toBe(examples[0].leader?.name);
      expect(
        screen.getByRole("link", { name: "Rozwiąż quiz" }),
      ).toHaveAttribute("href", "/surveys/mypolitics");
      expect(screen.getByText("Przykładowy wynik 1 z 3")).toBeInTheDocument();
    });
  });

  describe("when another chip is pressed", () => {
    it("shows that example in place", () => {
      renderSection();

      fireEvent.click(
        screen.getByRole("button", { name: examples[2].leader?.name }),
      );

      expect(getPosterName()).toBe(examples[2].leader?.name);
      expect(screen.getByText("Przykładowy wynik 3 z 3")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: examples[2].leader?.name }),
      ).toHaveAttribute("aria-pressed", "true");
    });
  });

  describe("given no example", () => {
    it("shows nothing instead of failing", () => {
      const { container } = renderWithI18n(
        <MemoryRouter>
          <QuizExampleResults examples={[]} slug="mypolitics" colors={COLORS} />
        </MemoryRouter>,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
