import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AnswerGhost } from "./AnswerGhost";

describe("<AnswerGhost />", () => {
  describe("when something is typed into it", () => {
    it("adds an answer with it and stays empty", () => {
      const onAdd = vi.fn();

      renderWithI18n(<AnswerGhost onAdd={onAdd} />);
      const field = screen.getByPlaceholderText(
        "Dodaj odpowiedź",
      ) as HTMLInputElement;

      fireEvent.change(field, { target: { value: "T" } });

      expect(onAdd).toHaveBeenCalledWith("T");
      expect(field.value).toBe("");
    });
  });
});
