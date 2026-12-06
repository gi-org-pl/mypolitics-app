import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GhostAxisTitle } from "./GhostAxisTitle";

const setup = () => {
  const onType = vi.fn();

  renderWithI18n(<GhostAxisTitle onType={onType} />);

  return { onType, field: screen.getByLabelText("Tytuł nowej osi") };
};

describe("<GhostAxisTitle />", () => {
  describe("given nothing typed yet", () => {
    it("says Nowa oś, dimmed", () => {
      const { field } = setup();

      expect(field.getAttribute("placeholder")).toBe("Nowa oś");
      expect((field as HTMLInputElement).value).toBe("");
    });
  });

  describe("when a character is typed", () => {
    it("hands it over to start the axis", () => {
      const { onType, field } = setup();

      fireEvent.change(field, { target: { value: "P" } });

      expect(onType).toHaveBeenCalledWith("P");
    });
  });

  describe("when only spaces are typed", () => {
    it("starts nothing", () => {
      const { onType, field } = setup();

      fireEvent.change(field, { target: { value: "  " } });

      expect(onType).not.toHaveBeenCalled();
    });
  });
});
