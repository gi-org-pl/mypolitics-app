import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizFinderChip } from "./QuizFinderChip";

const ICON = { kind: "set", id: "fa-scroll", color: "#F89D37" } as const;

describe("<QuizFinderChip />", () => {
  describe("given an answer", () => {
    it("shows the question's name and the answer, and is named for changing it", () => {
      renderWithI18n(
        <QuizFinderChip
          name="Temat"
          answer="Historia"
          icon={ICON}
          onEdit={vi.fn()}
        />,
      );

      const chip = screen.getByRole("button", {
        name: "Zmień odpowiedź - Temat: Historia",
      });

      expect(chip).toHaveTextContent("Temat: Historia");
    });
  });

  describe("when it is pressed", () => {
    it("opens the answer again", () => {
      const onEdit = vi.fn();

      renderWithI18n(
        <QuizFinderChip
          name="Czas"
          answer="do 10 min"
          icon={ICON}
          onEdit={onEdit}
        />,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onEdit).toHaveBeenCalledTimes(1);
    });
  });
});
