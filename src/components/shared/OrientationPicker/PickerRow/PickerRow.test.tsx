import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PickerRow } from "./PickerRow";

describe("<PickerRow />", () => {
  describe("when the row is pressed", () => {
    it("changes its control", () => {
      const onChange = vi.fn();

      render(
        <PickerRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByText("Wolny rynek"));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect((screen.getByRole("checkbox") as HTMLInputElement).checked).toBe(
        true,
      );
    });
  });

  describe("when it is ticked or unticked", () => {
    it("fades its background in 300 ms, and at once under reduced motion", () => {
      render(
        <PickerRow
          orientation={{ id: "a", name: "Wolny rynek" }}
          type="checkbox"
          isChecked
          onChange={vi.fn()}
        />,
      );
      const row = screen.getByText("Wolny rynek").closest("label");

      expect(row?.className).toContain("bg-gi-ash");
      expect(row?.className).toContain("transition-colors");
      expect(row?.className).toContain("duration-300");
      expect(row?.className).toContain("motion-reduce:transition-none");
    });
  });
});
