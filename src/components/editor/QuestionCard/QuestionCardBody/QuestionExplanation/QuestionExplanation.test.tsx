import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionExplanation } from "./QuestionExplanation";

describe("<QuestionExplanation />", () => {
  describe("given an explanation", () => {
    it("shows it in a field named by its label", () => {
      renderWithI18n(
        <QuestionExplanation value="Bo tak." onChange={vi.fn()} />,
      );

      expect(
        screen.getByLabelText("Wyjaśnienie pod pytaniem (opcjonalnie)"),
      ).toHaveValue("Bo tak.");
    });
  });

  describe("when it is typed", () => {
    it("reports the new text", () => {
      const onChange = vi.fn();
      renderWithI18n(<QuestionExplanation value="" onChange={onChange} />);

      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Nowe wyjaśnienie" },
      });

      expect(onChange).toHaveBeenCalledWith("Nowe wyjaśnienie");
    });
  });
});
