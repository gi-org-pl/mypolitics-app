import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisTitleField } from "./AxisTitleField";

describe("<AxisTitleField />", () => {
  describe("given a title", () => {
    it("shows it in the field and in the copy that sizes it", () => {
      renderWithI18n(<AxisTitleField title="Transport" onRename={vi.fn()} />);

      const field = screen.getByRole("textbox", { name: "Nazwa osi" });

      expect((field as HTMLTextAreaElement).value).toBe("Transport");
      expect(field.parentElement?.getAttribute("data-value")).toBe("Transport");
    });
  });

  describe("given no title", () => {
    it("sizes the field by its placeholder", () => {
      renderWithI18n(<AxisTitleField title="" onRename={vi.fn()} />);

      const field = screen.getByPlaceholderText("Nazwa osi");

      expect(field.parentElement?.getAttribute("data-value")).toBe("Nazwa osi");
    });
  });

  describe("when a new title is typed and Enter pressed", () => {
    it("saves it", () => {
      const onRename = vi.fn();

      renderWithI18n(<AxisTitleField title="Transport" onRename={onRename} />);

      const field = screen.getByRole("textbox", { name: "Nazwa osi" });

      field.focus();
      fireEvent.focus(field);
      fireEvent.change(field, { target: { value: "Parkowanie " } });
      fireEvent.keyDown(field, { key: "Enter" });
      fireEvent.blur(field);

      expect(onRename).toHaveBeenCalledWith("Parkowanie");
    });
  });
});
