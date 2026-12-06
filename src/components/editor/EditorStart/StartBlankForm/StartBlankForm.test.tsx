import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartBlankForm } from "./StartBlankForm";

describe("<StartBlankForm />", () => {
  describe("given a title", () => {
    it("shows it in the title field and says what comes after creating", () => {
      renderWithI18n(
        <StartBlankForm title="Moje miasto" onTitleChange={vi.fn()} />,
      );

      expect(screen.getByRole("textbox", { name: "Tytuł quizu" })).toHaveValue(
        "Moje miasto",
      );
      expect(
        screen.getByText(
          "Po utworzeniu zobaczysz pusty quiz. Każda zakładka podpowie pierwszy krok.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("when the author types a title", () => {
    it("reports it", () => {
      const onTitleChange = vi.fn();

      renderWithI18n(<StartBlankForm title="" onTitleChange={onTitleChange} />);
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Nowy" },
      });

      expect(onTitleChange).toHaveBeenCalledWith("Nowy");
    });
  });
});
