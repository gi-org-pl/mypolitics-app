import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { CompassQuestion } from "./CompassQuestion";

const [TRAIL] = createHolidayExample().quiz.questions;

const getPressed = () =>
  screen
    .getAllByRole("button", { pressed: true })
    .map(({ textContent }) => textContent);

describe("<CompassQuestion />", () => {
  describe("given an answered question", () => {
    it("marks its answer on the scale", () => {
      renderWithI18n(
        <CompassQuestion
          question={TRAIL}
          answers={{ trail: "agree" }}
          onChange={vi.fn()}
        />,
      );

      expect(getPressed()).toEqual(["Częściowo za"]);
    });
  });

  describe("given a skipped question", () => {
    it("marks nothing, and an answer can still be pressed", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <CompassQuestion
          question={TRAIL}
          answers={{ trail: null }}
          onChange={onChange}
        />,
      );
      expect(screen.queryByRole("button", { pressed: true })).toBeNull();

      fireEvent.click(screen.getByRole("button", { name: "Zdecydowanie za" }));
      expect(onChange).toHaveBeenCalledExactlyOnceWith("strongly-agree");
    });
  });
});
