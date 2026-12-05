import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationDetailsDialogActions } from "./OrientationDetailsDialogActions";

describe("<OrientationDetailsDialogActions />", () => {
  describe("given the result can be compared with the orientation", () => {
    it('offers "Porównaj" first, then "Zamknij", each calling its handler', () => {
      const onClose = vi.fn();
      const onCompare = vi.fn();

      renderWithI18n(
        <OrientationDetailsDialogActions
          onClose={onClose}
          onCompare={onCompare}
        />,
      );

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Porównaj", "Zamknij"]);

      fireEvent.click(screen.getByRole("button", { name: "Porównaj" }));
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onCompare).toHaveBeenCalledTimes(1);
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("given it cannot", () => {
    it('offers "Zamknij" alone', () => {
      renderWithI18n(<OrientationDetailsDialogActions onClose={vi.fn()} />);

      expect(
        screen.getAllByRole("button").map((button) => button.textContent),
      ).toEqual(["Zamknij"]);
    });
  });
});
