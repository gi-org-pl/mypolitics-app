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
});
