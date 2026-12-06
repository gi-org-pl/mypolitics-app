import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MyQuizOrientationRow } from "./MyQuizOrientationRow";
import { MY_QUIZ_ROW_LENGTH } from "./MyQuizOrientationRow.constants";

describe("<MyQuizOrientationRow />", () => {
  describe("given a quiz's orientations", () => {
    it("fills the row with them, as decoration that lets presses through", () => {
      render(
        <MyQuizOrientationRow
          orientations={[{ color: "#4EB96F" }, { color: "#E54C3C" }]}
        />,
      );

      const row = screen.getByTestId("my-quiz-orientation-row");

      expect(row).toHaveAttribute("aria-hidden", "true");
      expect(row).toHaveClass("pointer-events-none");
      expect(screen.getAllByTestId("orientation-avatar")).toHaveLength(
        MY_QUIZ_ROW_LENGTH,
      );
    });
  });

  describe("given a quiz without orientations", () => {
    it("keeps the row's height with nothing in it", () => {
      render(<MyQuizOrientationRow orientations={[]} />);

      expect(screen.getByTestId("my-quiz-orientation-row")).toHaveClass("h-8");
      expect(screen.queryByTestId("orientation-avatar")).toBeNull();
    });
  });
});
