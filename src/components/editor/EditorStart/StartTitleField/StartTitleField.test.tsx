import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { QUIZ_TITLE_MAX_LENGTH } from "@/constants/quiz-draft";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { StartTitleField } from "./StartTitleField";

describe("<StartTitleField />", () => {
  describe("given a quiz started from scratch", () => {
    it("is a text box labelled 'Tytuł quizu' holding the title", () => {
      renderWithI18n(
        <StartTitleField value="Moje miasto" onChange={vi.fn()} />,
      );

      expect(screen.getByRole("textbox", { name: "Tytuł quizu" })).toHaveValue(
        "Moje miasto",
      );
    });

    it("limits the title to the longest one a quiz may have", () => {
      renderWithI18n(<StartTitleField value="" onChange={vi.fn()} />);

      expect(screen.getByRole("textbox")).toHaveAttribute(
        "maxlength",
        String(QUIZ_TITLE_MAX_LENGTH),
      );
    });
  });

  describe("given a quiz made from another", () => {
    it("is labelled 'Tytuł nowego quizu'", () => {
      renderWithI18n(<StartTitleField value="" onChange={vi.fn()} isCopy />);

      expect(
        screen.getByRole("textbox", { name: "Tytuł nowego quizu" }),
      ).toBeInTheDocument();
    });
  });

  describe("when the author types", () => {
    it("reports the new title", () => {
      const onChange = vi.fn();

      renderWithI18n(<StartTitleField value="" onChange={onChange} />);
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Nowy" },
      });

      expect(onChange).toHaveBeenCalledWith("Nowy");
    });
  });
});
