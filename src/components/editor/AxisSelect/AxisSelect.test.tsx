import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AxisSelect } from "./AxisSelect";

const AXES = [
  { id: "t", name: "Transport" },
  { id: "b", name: "Budżet" },
  { id: "n", name: "  " },
];

const open = () =>
  fireEvent.keyDown(screen.getByRole("button", { name: /Oś/ }), {
    key: "Enter",
  });

describe("<AxisSelect />", () => {
  describe("given an axis the module shows", () => {
    it("shows its name as the value", () => {
      renderWithI18n(
        <AxisSelect label="Oś" axes={AXES} id="b" onChange={vi.fn()} />,
      );

      expect(screen.getByText("Budżet")).toBeTruthy();
    });
  });

  describe("given a label", () => {
    it("shows it over the select and names the select with it", () => {
      renderWithI18n(
        <AxisSelect label="Oś X (kompas X)" axes={AXES} onChange={vi.fn()} />,
      );

      expect(screen.getByText("Oś X (kompas X)")).toBeTruthy();
      expect(
        screen.getByRole("button", { name: /Oś X \(kompas X\)/ }),
      ).toBeTruthy();
    });
  });

  describe("given a hint", () => {
    it("shows it under the select", () => {
      renderWithI18n(
        <AxisSelect
          label="Oś"
          axes={[]}
          hint="Quiz nie ma jeszcze osi."
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByText("Quiz nie ma jeszcze osi.")).toBeTruthy();
    });

    it("shows nothing under the select when the hint is false", () => {
      renderWithI18n(
        <AxisSelect label="Oś" axes={AXES} hint={false} onChange={vi.fn()} />,
      );

      expect(screen.queryByText("Quiz nie ma jeszcze osi.")).toBeNull();
    });
  });

  describe("given no axis yet", () => {
    it("asks to choose one", () => {
      renderWithI18n(<AxisSelect label="Oś" axes={AXES} onChange={vi.fn()} />);

      expect(screen.getByText("Wybierz oś")).toBeTruthy();
    });
  });

  describe("when it is opened", () => {
    it("lists every axis, the shown one selected, an unnamed one as such", () => {
      renderWithI18n(
        <AxisSelect label="Oś" axes={AXES} id="b" onChange={vi.fn()} />,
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
        <AxisSelect label="Oś" axes={AXES} id="n" onChange={vi.fn()} />,
      );

      expect(screen.getByRole("button", { name: /Oś/ }).textContent).toContain(
        "Oś bez nazwy",
      );
    });
  });

  describe("when an axis is picked", () => {
    it("hands its id on", () => {
      const onChange = vi.fn();

      renderWithI18n(<AxisSelect label="Oś" axes={AXES} onChange={onChange} />);
      open();
      fireEvent.click(screen.getByRole("menuitemradio", { name: "Transport" }));

      expect(onChange).toHaveBeenCalledWith("t");
    });
  });
});
