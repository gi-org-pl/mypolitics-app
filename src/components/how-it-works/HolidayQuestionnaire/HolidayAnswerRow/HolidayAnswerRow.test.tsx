import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HolidayAnswerRow } from "./HolidayAnswerRow";

const { quiz } = createHolidayExample();
const [{ text, possibleAnswers }] = quiz.questions;

describe("<HolidayAnswerRow />", () => {
  describe("given an answer", () => {
    it("says the answer, the statement, the side and the points", () => {
      renderWithI18n(
        <HolidayAnswerRow
          text={text}
          answer={possibleAnswers[0]}
          side={quiz.orientations[0]}
          onOpen={vi.fn()}
        />,
      );

      expect(screen.getByRole("button")).toHaveAccessibleName(
        /^Zdecydowanie za ?Wolę szlak niż plażę\. ?Góry: 2$/,
      );
    });
  });

  describe("given a skipped question", () => {
    it("says it was skipped", () => {
      renderWithI18n(<HolidayAnswerRow text={text} onOpen={vi.fn()} />);

      expect(screen.getByRole("button")).toHaveAccessibleName(
        /^Wolę szlak niż plażę\. ?Pominięte$/,
      );
    });
  });

  describe("when pressed", () => {
    it("opens the question", () => {
      const onOpen = vi.fn();

      renderWithI18n(<HolidayAnswerRow text={text} onOpen={onOpen} />);
      fireEvent.click(screen.getByRole("button"));

      expect(onOpen).toHaveBeenCalledOnce();
    });
  });
});
