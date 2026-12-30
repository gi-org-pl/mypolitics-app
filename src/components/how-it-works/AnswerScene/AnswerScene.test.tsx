import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { AnswerScene } from "./AnswerScene";

describe("<AnswerScene />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("given some answers", () => {
    it("says how many points each side has", () => {
      const { quiz, answers } = createHolidayExample({
        trail: "strongly-agree",
        plan: "disagree",
      });

      renderWithI18n(
        <AnswerScene
          quiz={quiz}
          answers={answers}
          onAnswer={vi.fn()}
          onRestart={vi.fn()}
        />,
      );

      for (const points of ["2 z 6", "0 z 6", "1 z 4", "0 z 4"]) {
        expect(screen.getByText(`Punkty: ${points}`)).toBeInTheDocument();
      }
    });
  });

  describe("when a question is answered", () => {
    it("reports the question and the answer", async () => {
      const onAnswer = vi.fn();
      const { quiz } = createHolidayExample();

      renderWithI18n(
        <AnswerScene
          quiz={quiz}
          answers={{}}
          onAnswer={onAnswer}
          onRestart={vi.fn()}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Częściowo za" }));

      await vi.waitFor(() =>
        expect(onAnswer).toHaveBeenCalledExactlyOnceWith("trail", "agree"),
      );
    });
  });
});
