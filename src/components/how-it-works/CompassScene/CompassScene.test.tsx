import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassScene } from "./CompassScene";

describe("<CompassScene />", () => {
  it("has a question for each axis: one place question and one pace question", () => {
    const { quiz, answers, result } = createHolidayExample();

    renderWithI18n(
      <CompassScene
        quiz={quiz}
        answers={answers}
        result={result}
        isOwn={false}
        onChange={vi.fn()}
      />,
    );
    const asked = screen
      .getAllByRole("group")
      .map((group) => group.getAttribute("aria-label"));

    expect(
      quiz.questions
        .filter(({ text }) => asked.includes(text))
        .map(({ categoryId }) => categoryId),
    ).toEqual(["place", "pace"]);
  });

  describe("when a question is answered again", () => {
    it("reports the question and the answer", () => {
      const onChange = vi.fn();
      const { quiz, answers, result } = createHolidayExample();

      renderWithI18n(
        <CompassScene
          quiz={quiz}
          answers={answers}
          result={result}
          isOwn={false}
          onChange={onChange}
        />,
      );
      fireEvent.click(
        within(
          screen.getByRole("group", { name: "Lubię wyjazdy bez planu." }),
        ).getByRole("button", { name: "Częściowo przeciw" }),
      );

      expect(onChange).toHaveBeenCalledExactlyOnceWith("plan", "disagree");
    });
  });
});
