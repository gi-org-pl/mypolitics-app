import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { moduleQuiz } from "@/utils/result-modules/resolveResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createResultModule } from "@/utils/vitest/results/createResultModule";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { QuizLearnRowIllustration } from "./QuizLearnRowIllustration";

const [identityExample] = getQuizExamples(identityResultQuiz, "mypolitics");
const rankingQuiz = {
  ...moduleQuiz,
  resultModules: [
    createResultModule("ranking", "horizontal_bar", {
      orientationIds: ["liberal", "socialist", "green"],
      copies: { title: "Szkoły filozoficzne" },
    }),
  ],
};
const [rankingExample] = getQuizExamples(rankingQuiz, "filozoficzny");

describe("<QuizLearnRowIllustration />", () => {
  beforeEach(() => {
    stubReducedMotion(true);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the map row", () => {
    it("draws the map with the module's name of the middle", () => {
      renderWithI18n(
        <QuizLearnRowIllustration
          kind="map"
          survey={identityResultQuiz}
          example={identityExample}
        />,
      );

      expect(
        screen.getByRole("img", { name: /mapie poglądów/ }),
      ).toBeInTheDocument();
    });
  });

  describe("given the identity row", () => {
    it("ends on the archetype result of the first example", () => {
      const archetype = identityExample.resolved.modules.find(
        (module) => module.type === "archetype",
      );

      renderWithI18n(
        <QuizLearnRowIllustration
          kind="identity"
          survey={identityResultQuiz}
          example={identityExample}
        />,
      );

      expect(
        screen.getByRole("img", { name: /awatar tożsamości/ }),
      ).toHaveTextContent(archetype?.entries[0]?.orientation.name ?? "-");
    });
  });

  describe("given the ranking row", () => {
    it("draws the real ranking of the first example, inert", () => {
      const { container } = renderWithI18n(
        <QuizLearnRowIllustration
          kind="ranking"
          survey={rankingQuiz}
          example={rankingExample}
        />,
      );

      expect(container.firstElementChild).toHaveAttribute("inert");
      expect(container).toHaveTextContent("Szkoły filozoficzne");
    });
  });

  describe("given the comparison row", () => {
    it("names the friend of the agreement", () => {
      renderWithI18n(
        <QuizLearnRowIllustration
          kind="comparison"
          survey={identityResultQuiz}
          example={identityExample}
        />,
      );

      expect(screen.getByRole("img", { name: /znajomych/ })).toHaveTextContent(
        "Znajomy",
      );
    });
  });
});
