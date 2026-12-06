import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AdminReasonField } from "./AdminReasonField";

describe("<AdminReasonField />", () => {
  describe("given a label and a value", () => {
    it("is a text field with that name and value", () => {
      render(
        <AdminReasonField label="Powód" value="Spam." onChange={vi.fn()} />,
      );

      expect(
        (screen.getByRole("textbox", { name: /Powód/ }) as HTMLTextAreaElement)
          .value,
      ).toBe("Spam.");
    });
  });

  describe("when more than 500 characters are typed", () => {
    it("passes on the first 500", () => {
      const onChange = vi.fn();

      render(<AdminReasonField label="Powód" value="" onChange={onChange} />);
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "a".repeat(510) },
      });

      expect(onChange).toHaveBeenCalledWith("a".repeat(500));
    });
  });

  describe("while the step is sent", () => {
    it("is disabled", () => {
      render(
        <AdminReasonField
          label="Powód"
          value=""
          onChange={vi.fn()}
          isDisabled
        />,
      );

      expect(
        (screen.getByRole("textbox") as HTMLTextAreaElement).disabled,
      ).toBe(true);
    });
  });
});
