import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizAlert } from "./MyQuizAlert";

const MESSAGE = "Nie udało się zduplikować quizu.";

describe("<MyQuizAlert />", () => {
  describe("given a task that can be tried again", () => {
    it("says what did not work and tries again on 'Ponów'", () => {
      const onRetry = vi.fn();

      renderWithI18n(
        <MyQuizAlert message={MESSAGE} onRetry={onRetry} onDismiss={vi.fn()} />,
      );

      expect(screen.getByRole("alert")).toHaveTextContent(MESSAGE);
      fireEvent.click(screen.getByRole("button", { name: "Ponów" }));
      expect(onRetry).toHaveBeenCalledTimes(1);
    });
  });

  describe("given nothing to try again", () => {
    it("offers only to close it", () => {
      const onDismiss = vi.fn();

      renderWithI18n(<MyQuizAlert message={MESSAGE} onDismiss={onDismiss} />);

      expect(screen.queryByRole("button", { name: "Ponów" })).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });
  });

  describe.each([
    [true, "a panel of its own", true],
    [false, "on a quiz's panel", false],
  ])("when framed is %s", (isFramed, _, hasPanel) => {
    it(`is ${hasPanel ? "" : "not "}a panel`, () => {
      const { container } = renderWithI18n(
        <MyQuizAlert
          message={MESSAGE}
          isFramed={isFramed}
          onDismiss={vi.fn()}
        />,
      );

      expect(
        container.firstElementChild?.className.includes("bg-gi-red/8"),
      ).toBe(hasPanel);
    });
  });
});
