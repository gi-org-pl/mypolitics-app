import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFilterFooter } from "./QuizFilterFooter";

describe("<QuizFilterFooter />", () => {
  describe("given a count of quizzes", () => {
    it("says how many the list shows", () => {
      renderWithI18n(
        <QuizFilterFooter resultCount={2} onClear={vi.fn()} onDone={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Pokaż 2 quizy" }),
      ).toBeInTheDocument();
    });

    it("uses the plural form of the count", () => {
      renderWithI18n(
        <QuizFilterFooter resultCount={5} onClear={vi.fn()} onDone={vi.fn()} />,
      );

      expect(
        screen.getByRole("button", { name: "Pokaż 5 quizów" }),
      ).toBeInTheDocument();
    });
  });

  describe("when its buttons are pressed", () => {
    it("clears the filters or closes them", () => {
      const onClear = vi.fn();
      const onDone = vi.fn();

      renderWithI18n(
        <QuizFilterFooter resultCount={1} onClear={onClear} onDone={onDone} />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Wyczyść" }));
      fireEvent.click(screen.getByRole("button", { name: "Pokaż 1 quiz" }));

      expect(onClear).toHaveBeenCalledTimes(1);
      expect(onDone).toHaveBeenCalledTimes(1);
    });
  });
});
