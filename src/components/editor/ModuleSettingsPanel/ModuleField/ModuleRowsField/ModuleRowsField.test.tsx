import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { RESULT_MODULE_VALUE_DEFINITIONS } from "@/constants/results";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleRowsField } from "./ModuleRowsField";

const renderRows = (
  values: { key: string; value: unknown }[],
  onChange = vi.fn(),
) => {
  renderWithI18n(
    <ModuleRowsField
      module={{ values: values as never }}
      onChange={onChange}
    />,
  );

  return onChange;
};

describe("<ModuleRowsField />", () => {
  describe("given a module that holds a number of rows", () => {
    it("shows it between a minus and a plus", () => {
      renderRows([{ key: "visibleRows", value: 3 }]);

      expect(
        screen.getByRole("group", { name: "Widoczne wiersze" }),
      ).toBeTruthy();
      expect(screen.getByRole("status").textContent).toBe("3");
    });
  });

  describe("given a module that leaves the key out", () => {
    it("shows the key's default", () => {
      renderRows([]);

      expect(screen.getByRole("status").textContent).toBe(
        String(RESULT_MODULE_VALUE_DEFINITIONS.visibleRows.fallback),
      );
    });
  });

  describe("given a value that is not a number", () => {
    it("shows the key's default", () => {
      renderRows([{ key: "visibleRows", value: { pl: "x" } }]);

      expect(screen.getByRole("status").textContent).toBe(
        String(RESULT_MODULE_VALUE_DEFINITIONS.visibleRows.fallback),
      );
    });
  });

  describe("when the plus and the minus are pressed", () => {
    it("hands on one row more and one row less", () => {
      const onChange = renderRows([{ key: "visibleRows", value: 3 }]);

      fireEvent.click(screen.getByRole("button", { name: "Więcej wierszy" }));
      fireEvent.click(screen.getByRole("button", { name: "Mniej wierszy" }));

      expect(onChange).toHaveBeenNthCalledWith(1, 4);
      expect(onChange).toHaveBeenNthCalledWith(2, 2);
    });
  });

  describe("given one row", () => {
    it("stops the minus", () => {
      renderRows([{ key: "visibleRows", value: 1 }]);

      expect(
        (
          screen.getByRole("button", {
            name: "Mniej wierszy",
          }) as HTMLButtonElement
        ).disabled,
      ).toBe(true);
      expect(
        (
          screen.getByRole("button", {
            name: "Więcej wierszy",
          }) as HTMLButtonElement
        ).disabled,
      ).toBe(false);
    });
  });

  describe("given the most rows the key takes", () => {
    it("stops the plus", () => {
      renderRows([
        {
          key: "visibleRows",
          value: RESULT_MODULE_VALUE_DEFINITIONS.visibleRows.max,
        },
      ]);

      expect(
        (
          screen.getByRole("button", {
            name: "Więcej wierszy",
          }) as HTMLButtonElement
        ).disabled,
      ).toBe(true);
    });
  });
});
