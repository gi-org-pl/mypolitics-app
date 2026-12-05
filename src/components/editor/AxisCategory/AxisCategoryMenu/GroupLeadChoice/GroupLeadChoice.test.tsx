import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GroupLeadChoice } from "./GroupLeadChoice";

describe("<GroupLeadChoice />", () => {
  describe("given the axis names its group", () => {
    it("is checked, with a filled box and a tick", () => {
      renderWithI18n(
        <GroupLeadChoice isChecked isDisabled={false} onChange={vi.fn()} />,
      );

      const choice = screen.getByRole("menuitemcheckbox", {
        name: "Ta oś nazywa grupę",
      });

      expect(choice.getAttribute("aria-checked")).toBe("true");
      expect(choice.querySelector(".bg-gi-primary .bg-white")).toBeTruthy();
    });
  });

  describe("when pressed", () => {
    it("switches the group lead", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <GroupLeadChoice
          isChecked={false}
          isDisabled={false}
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByRole("menuitemcheckbox"));

      expect(onChange).toHaveBeenCalledWith(true);
    });
  });

  describe("given the axis has no category", () => {
    it("is disabled, dimmed and does nothing when pressed", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <GroupLeadChoice isChecked={false} isDisabled onChange={onChange} />,
      );
      const choice = screen.getByRole("menuitemcheckbox");

      fireEvent.click(choice);

      expect(choice.getAttribute("aria-disabled")).toBe("true");
      expect(choice.className).toContain("opacity-50");
      expect(choice.querySelector(".bg-white.border")).toBeTruthy();
      expect(onChange).not.toHaveBeenCalled();
    });
  });
});
