import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleAxisSelect } from "./ModuleAxisSelect";

const AXES = [
  { id: "t", name: "Transport" },
  { id: "b", name: "Budżet" },
  { id: "n", name: "  " },
];

const open = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: /Oś/ }), {
    key: "Enter",
  });

describe("<ModuleAxisSelect />", () => {
  describe("given an axis the module shows", () => {
    it("shows its name as the value", () => {
      renderWithI18n(
        <ModuleAxisSelect axes={AXES} id="b" onChange={vi.fn()} />,
      );

      expect(screen.getByText("Budżet")).toBeTruthy();
    });
  });

  describe("given no axis yet", () => {
    it("asks to choose one", () => {
      renderWithI18n(<ModuleAxisSelect axes={AXES} onChange={vi.fn()} />);

      expect(screen.getByText("Wybierz oś")).toBeTruthy();
    });
  });

  describe("when it is opened", () => {
    it("lists every axis, the shown one selected, an unnamed one as such", () => {
      renderWithI18n(
        <ModuleAxisSelect axes={AXES} id="b" onChange={vi.fn()} />,
      );

      open();

      const items = screen.getAllByRole("menuitemradio");

      expect(items.map(({ textContent }) => textContent)).toEqual([
        "Transport",
        "Budżet",
        "Oś bez nazwy",
      ]);
      expect(items[1].getAttribute("aria-checked")).toBe("true");
    });
  });

  describe("given the shown axis has no name", () => {
    it("shows it as an axis without a name", () => {
      renderWithI18n(
        <ModuleAxisSelect axes={AXES} id="n" onChange={vi.fn()} />,
      );

      expect(screen.getByRole("button", { name: /Oś/ }).textContent).toContain(
        "Oś bez nazwy",
      );
    });
  });

  describe("when an axis is picked", () => {
    it("hands its id on", () => {
      const onChange = vi.fn();

      renderWithI18n(<ModuleAxisSelect axes={AXES} onChange={onChange} />);
      open();
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Transport" }));

      expect(onChange).toHaveBeenCalledWith("t");
    });
  });
});
