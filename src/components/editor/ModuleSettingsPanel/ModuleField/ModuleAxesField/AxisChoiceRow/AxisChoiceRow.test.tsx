import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisChoiceRow } from "./AxisChoiceRow";

describe("<AxisChoiceRow />", () => {
  describe("given an axis name", () => {
    it("shows it in a list item with a cross named after the axis", () => {
      renderWithI18n(
        <ul>
          <AxisChoiceRow name="Transport" onRemove={vi.fn()} />
        </ul>,
      );

      expect(screen.getByRole("listitem").textContent).toContain("Transport");
      expect(
        screen.getByRole("button", { name: "Usuń oś z modułu: Transport" }),
      ).toBeTruthy();
    });
  });

  describe("when the cross is pressed", () => {
    it("calls onRemove", () => {
      const onRemove = vi.fn();

      renderWithI18n(
        <ul>
          <AxisChoiceRow name="Transport" onRemove={onRemove} />
        </ul>,
      );
      fireEvent.click(screen.getByRole("button"));

      expect(onRemove).toHaveBeenCalledTimes(1);
    });
  });
});
