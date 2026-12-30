import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorSheet } from "./EditorSheet";

const COUNTS = { basics: 0, questions: 0, results: 0 };

describe("<EditorSheet />", () => {
  describe("given the open tab and its content", () => {
    it("shows the content as the panel of that tab", () => {
      renderWithI18n(
        <EditorSheet tab="questions" counts={COUNTS} onChange={vi.fn()}>
          <p>Lista pytań</p>
        </EditorSheet>,
      );

      expect(
        screen.getByRole("tabpanel", { name: "Pytania" }),
      ).toContainElement(screen.getByText("Lista pytań"));
    });
  });

  describe("when another tab is chosen", () => {
    it("passes it on", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <EditorSheet tab="questions" counts={COUNTS} onChange={onChange}>
          <p>Lista pytań</p>
        </EditorSheet>,
      );
      fireEvent.click(screen.getByRole("tab", { name: "Wyniki" }));

      expect(onChange).toHaveBeenCalledWith("results");
    });
  });
});
