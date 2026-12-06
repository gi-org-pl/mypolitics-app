import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminAccountFilterSelect } from "./AdminAccountFilterSelect";

const OPTIONS = [
  { label: "Wszystkie" },
  { value: "ACTIVE", label: "Aktywne" },
  { value: "SUSPENDED", label: "Zawieszone" },
];

const renderSelect = (value?: string) => {
  const onChange = vi.fn();

  renderWithI18n(
    <AdminAccountFilterSelect
      label="Status"
      options={OPTIONS}
      value={value}
      onChange={onChange}
    />,
  );

  return onChange;
};

const open = (name: string) =>
  fireEvent.keyDown(screen.getByRole("button", { name }), { key: "Enter" });

describe("<AdminAccountFilterSelect />", () => {
  describe("given no value", () => {
    it("shows the first option, named with the filter", () => {
      renderSelect();

      expect(
        screen.getByRole("button", { name: "Status: Wszystkie" }),
      ).toHaveTextContent("Wszystkie");
    });
  });

  describe("when it is opened", () => {
    it("offers every option, the current one selected", () => {
      renderSelect("SUSPENDED");

      open("Status: Zawieszone");

      const items = screen.getAllByRole("menuitemradio");

      expect(items.map(({ textContent }) => textContent)).toEqual([
        "Wszystkie",
        "Aktywne",
        "Zawieszone",
      ]);
      expect(items[2]).toHaveAttribute("aria-checked", "true");
    });
  });

  describe("when an option is picked", () => {
    it("hands its value on, none for the first", () => {
      const onChange = renderSelect("ACTIVE");

      open("Status: Aktywne");
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Wszystkie" }));

      expect(onChange).toHaveBeenCalledWith(undefined);
    });
  });
});
