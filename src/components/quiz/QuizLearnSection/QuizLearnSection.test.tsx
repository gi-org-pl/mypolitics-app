import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { moduleQuiz } from "@/utils/result-modules/resolveResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { QuizLearnSection } from "./QuizLearnSection";

const ROW_TITLES = {
  map: "Zobaczysz, gdzie stoisz na mapie poglądów.",
  identity: "Poznasz tożsamość, która najlepiej Cię opisuje.",
  ranking: "Zobaczysz, co jest Ci najbliższe, i jak daleko do reszty.",
  comparison: "Porównasz się ze znajomymi.",
};

const getRowTitles = () =>
  Object.values(ROW_TITLES).filter((title) => screen.queryByText(title));

describe("<QuizLearnSection />", () => {
  beforeEach(() => {
    stubReducedMotion(true);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the identity quiz", () => {
    it("shows the heading and the map, identity and comparison rows, alternating", () => {
      const [example] = getQuizExamples(identityResultQuiz, "mypolitics");
      const { container } = renderWithI18n(
        <QuizLearnSection survey={identityResultQuiz} example={example} />,
      );

      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Czego się o sobie dowiesz",
        }),
      ).toBeInTheDocument();
      expect(getRowTitles()).toEqual([
        ROW_TITLES.map,
        ROW_TITLES.identity,
        ROW_TITLES.comparison,
      ]);
      expect(
        Array.from(container.querySelectorAll(".lg\\:flex-row-reverse")),
      ).toHaveLength(1);
    });
  });

  describe("given a ranking-only quiz", () => {
    it("shows the ranking and the comparison rows", () => {
      const survey = {
        ...moduleQuiz,
        resultModules: [
          createResultModule("ranking", "horizontal_bar", {
            orientationIds: ["liberal", "socialist", "green"],
            copies: { title: "Szkoły filozoficzne" },
          }),
        ],
      };
      const [example] = getQuizExamples(survey, "filozoficzny");

      renderWithI18n(<QuizLearnSection survey={survey} example={example} />);

      expect(getRowTitles()).toEqual([
        ROW_TITLES.ranking,
        ROW_TITLES.comparison,
      ]);
    });
  });

  describe("given a quiz that says nothing about the person", () => {
    it("shows no section", () => {
      const survey = {
        ...moduleQuiz,
        resultModules: [createResultModule("bar", "double_axis")],
      };
      const [example] = getQuizExamples(survey, "witkacy-bez-tajemnic");
      const { container } = renderWithI18n(
        <QuizLearnSection survey={survey} example={example} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
