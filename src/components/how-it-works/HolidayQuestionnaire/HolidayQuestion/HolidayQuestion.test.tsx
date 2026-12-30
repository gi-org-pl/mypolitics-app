import { fireEvent, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import { HolidayQuestion } from "./HolidayQuestion";

const [TRAIL] = createHolidayExample().quiz.questions;

const renderQuestion = () => {
  const onPress = vi.fn();
  const onAnswer = vi.fn();

  renderWithI18n(
    <HolidayQuestion question={TRAIL} onPress={onPress} onAnswer={onAnswer} />,
  );

  return { onPress, onAnswer };
};

describe("<HolidayQuestion />", () => {
  beforeEach(() => stubReducedMotion(true));

  afterEach(() => vi.unstubAllGlobals());

  describe("when an answer is pressed", () => {
    it("says so at once, with the box the points leave from", () => {
      const { onPress } = renderQuestion();
      const button = screen.getByRole("button", { name: "Zdecydowanie za" });

      fireEvent.click(button);

      expect(onPress).toHaveBeenCalledExactlyOnceWith(
        TRAIL.possibleAnswers[0],
        expect.any(Element),
      );
      expect(onPress.mock.calls[0][1]).toContainElement(button);
    });

    it("reports the answer", async () => {
      const { onAnswer } = renderQuestion();

      fireEvent.click(
        screen.getByRole("button", { name: "Częściowo przeciw" }),
      );

      await vi.waitFor(() =>
        expect(onAnswer).toHaveBeenCalledExactlyOnceWith("disagree"),
      );
    });
  });

  describe("when the question is skipped", () => {
    it("reports no answer, and throws no points", () => {
      const { onPress, onAnswer } = renderQuestion();

      fireEvent.click(screen.getByRole("button", { name: "Pomiń" }));

      expect(onAnswer).toHaveBeenCalledExactlyOnceWith(null);
      expect(onPress).not.toHaveBeenCalled();
    });
  });
});
