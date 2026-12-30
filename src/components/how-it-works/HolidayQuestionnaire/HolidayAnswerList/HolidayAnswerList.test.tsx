import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HolidayAnswerList } from "./HolidayAnswerList";

const renderList = () => {
  const onOpen = vi.fn();
  const onRestart = vi.fn();
  const { quiz, answers } = createHolidayExample();

  renderWithI18n(
    <HolidayAnswerList
      questions={quiz.questions}
      orientations={quiz.orientations}
      answers={{ ...answers, summit: null }}
      onOpen={onOpen}
      onRestart={onRestart}
    />,
  );

  return { onOpen, onRestart };
};

describe("<HolidayAnswerList />", () => {
  it("lists every question with the side its answer counted for", () => {
    renderList();

    expect(
      screen.getAllByRole("listitem").map(({ textContent }) => textContent),
    ).toEqual([
      "Wolę szlak niż plażę.Góry: 2",
      "Lubię wyjazdy bez planu.Przygoda: 2",
      "Najlepiej odpoczywam nad wodą.Góry: 2",
      "W wakacje trzeba się wyspać.Spokój: 1",
      "Najlepszy widok jest ze szczytu.Pominięte",
    ]);
  });

  describe("when a question is pressed", () => {
    it("says which one", () => {
      const { onOpen } = renderList();

      fireEvent.click(screen.getByRole("button", { name: /bez planu/ }));

      expect(onOpen).toHaveBeenCalledExactlyOnceWith("plan");
    });
  });

  describe("when started again", () => {
    it("says so", () => {
      const { onRestart } = renderList();

      fireEvent.click(screen.getByRole("button", { name: "Od nowa" }));

      expect(onRestart).toHaveBeenCalledOnce();
    });
  });
});
