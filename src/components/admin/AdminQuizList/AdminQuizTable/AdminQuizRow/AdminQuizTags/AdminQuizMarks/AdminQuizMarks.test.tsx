import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizMarks } from "./AdminQuizMarks";

const NAMES = "Wyróżnione, Quiz partnera";

const renderMarks = () => {
  renderWithI18n(<AdminQuizMarks specialTags={["featured", "edu-partner"]} />);

  return screen.getByRole("button", { name: `Oznaczenia: ${NAMES}` });
};

describe("<AdminQuizMarks />", () => {
  it("keeps the names of the marks closed at first", () => {
    renderMarks();

    expect(screen.queryByText(NAMES)).not.toBeInTheDocument();
  });

  describe("when the pointer comes and goes", () => {
    it("shows the names and hides them", () => {
      const marks = renderMarks();

      fireEvent.mouseEnter(marks);
      expect(screen.getByText(NAMES)).toBeInTheDocument();

      fireEvent.mouseLeave(marks);
      expect(screen.queryByText(NAMES)).not.toBeInTheDocument();
    });
  });

  describe("when the keyboard focus comes and goes", () => {
    it("shows the names and hides them", () => {
      const marks = renderMarks();

      fireEvent.focus(marks);
      expect(screen.getByText(NAMES)).toBeInTheDocument();

      fireEvent.blur(marks);
      expect(screen.queryByText(NAMES)).not.toBeInTheDocument();
    });
  });

  describe("when they are pressed and Escape follows", () => {
    it("shows the names and hides them", () => {
      const marks = renderMarks();

      fireEvent.click(marks);
      expect(screen.getByText(NAMES)).toBeInTheDocument();

      fireEvent.keyDown(marks, { key: "Escape" });
      expect(screen.queryByText(NAMES)).not.toBeInTheDocument();
    });
  });
});
