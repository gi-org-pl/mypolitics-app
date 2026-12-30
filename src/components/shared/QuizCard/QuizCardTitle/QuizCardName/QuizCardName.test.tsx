import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getLongestWordWidth } from "@/utils/text/getLongestWordWidth";
import { QuizCardName } from "./QuizCardName";
import { NAME_SIZE_CLASS_NAME } from "./QuizCardName.constants";

describe("<QuizCardName />", () => {
  describe("given a name", () => {
    it("sizes it by its longest word and by the room it stands in", () => {
      render(<QuizCardName name="Quiz Tożsamościowy" />);

      const name = screen.getByText("Quiz Tożsamościowy");

      expect(name).toHaveClass(NAME_SIZE_CLASS_NAME);
      expect(name.style.getPropertyValue("--longest-word")).toBe(
        getLongestWordWidth("Tożsamościowy").toFixed(2),
      );
      expect(name.parentElement).toHaveClass("@container", "block");
    });
  });

  describe("given an empty name", () => {
    it("does not divide the room by zero", () => {
      const { container } = render(<QuizCardName name="" />);

      expect(
        container
          .querySelector<HTMLElement>("[style]")
          ?.style.getPropertyValue("--longest-word"),
      ).toBe("1.00");
    });
  });
});
