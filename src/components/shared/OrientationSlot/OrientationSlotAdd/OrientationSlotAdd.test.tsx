import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationSlotAdd } from "./OrientationSlotAdd";

describe("<OrientationSlotAdd />", () => {
  describe("wide", () => {
    it("reads Orientacja and is named after its target", () => {
      const onAdd = vi.fn();

      renderWithI18n(
        <OrientationSlotAdd isWide onAdd={onAdd} targetName="Góra" />,
      );
      fireEvent.click(
        screen.getByRole("button", { name: /Dodaj orientację: Góra/ }),
      );

      expect(onAdd).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Orientacja")).toBeTruthy();
    });
  });

  describe("compact, without a target", () => {
    it("is a plus named Dodaj orientację", () => {
      renderWithI18n(<OrientationSlotAdd isWide={false} onAdd={vi.fn()} />);

      expect(
        screen.getByRole("button", { name: "Dodaj orientację" }),
      ).toBeTruthy();
      expect(screen.queryByText("Orientacja")).toBeNull();
    });
  });
});
