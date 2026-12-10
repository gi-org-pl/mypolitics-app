import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleMarkerField } from "./ModuleMarkerField";

const renderMarker = (value: unknown, onChange = vi.fn()) => {
  renderWithI18n(
    <ModuleMarkerField
      module={{
        values:
          value === undefined ? [] : ([{ key: "marker", value }] as never),
      }}
      onChange={onChange}
    />,
  );

  return onChange;
};

const getBox = () => screen.getByLabelText("Znacznik") as HTMLInputElement;

describe("<ModuleMarkerField />", () => {
  describe("given a saved place", () => {
    it("shows it in the box with the switch on", () => {
      renderMarker(50);

      expect(getBox().value).toBe("50");
      expect(getBox().disabled).toBe(false);
      expect(
        screen
          .getByRole("switch", { name: "Pokaż znacznik" })
          .getAttribute("aria-checked"),
      ).toBe("true");
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("given the marker is off", () => {
    it("disables the box and has the switch off", () => {
      renderMarker("none");

      expect(getBox().disabled).toBe(true);
      expect(
        screen
          .getByRole("switch", { name: "Pokaż znacznik" })
          .getAttribute("aria-checked"),
      ).toBe("false");
    });
  });

  describe("when a place the key takes is typed", () => {
    it("writes it", () => {
      const onChange = renderMarker(50);

      fireEvent.change(getBox(), { target: { value: "70" } });

      expect(onChange).toHaveBeenCalledWith(70);
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("when a place the key refuses is typed", () => {
    it.each(["150", "abc"])(
      "shows the error and writes nothing for '%s'",
      (typed) => {
        const onChange = renderMarker(50);

        fireEvent.change(getBox(), { target: { value: typed } });

        expect(screen.getByRole("alert").textContent).toBe(
          "Wpisz liczbę od 0 do 100.",
        );
        expect(getBox().getAttribute("aria-invalid")).toBe("true");
        expect(getBox().value).toBe(typed);
        expect(onChange).not.toHaveBeenCalled();
      },
    );
  });

  describe("when the switch is turned off", () => {
    it("writes the off word", () => {
      const onChange = renderMarker(50);

      fireEvent.click(screen.getByRole("switch", { name: "Pokaż znacznik" }));

      expect(onChange).toHaveBeenCalledWith("none");
    });
  });

  describe("when the switch is turned on", () => {
    it("writes the place in the box", () => {
      const onChange = renderMarker("none");

      fireEvent.click(screen.getByRole("switch", { name: "Pokaż znacznik" }));

      expect(onChange).toHaveBeenCalledWith(50);
    });
  });
});
