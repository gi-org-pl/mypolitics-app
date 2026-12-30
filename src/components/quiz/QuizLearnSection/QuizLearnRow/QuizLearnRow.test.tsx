import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getQuizExamples } from "@/utils/quiz-example/getQuizExamples";
import { identityResultQuiz } from "@/utils/result-modules/identityQuizResult.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { getArchetypeOrientations } from "../utils/getArchetypeOrientations";
import { QuizLearnRow } from "./QuizLearnRow";

const [example] = getQuizExamples(identityResultQuiz, "mypolitics");

describe("<QuizLearnRow />", () => {
  beforeEach(() => {
    stubReducedMotion(true);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given the identity row", () => {
    it("shows its illustration, its sentence and a line counting the identities of the archetype", () => {
      const count = getArchetypeOrientations(identityResultQuiz).length;

      renderWithI18n(
        <QuizLearnRow
          kind="identity"
          isReversed={false}
          survey={identityResultQuiz}
          example={example}
        />,
      );

      expect(
        screen.getByRole("img", { name: /awatar tożsamości/ }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Poznasz tożsamość, która najlepiej Cię opisuje."),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          `Jedna z ${count} tożsamości, z opisem i dopasowaniem w procentach.`,
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a reversed row", () => {
    it("puts the illustration on the right on desktop", () => {
      const { container } = renderWithI18n(
        <QuizLearnRow
          kind="comparison"
          isReversed
          survey={identityResultQuiz}
          example={example}
        />,
      );

      expect(container.firstElementChild).toHaveClass("lg:flex-row-reverse");
    });
  });
});
