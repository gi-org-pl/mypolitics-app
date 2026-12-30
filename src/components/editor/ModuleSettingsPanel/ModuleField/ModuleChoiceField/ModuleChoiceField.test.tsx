import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleChoiceField } from "./ModuleChoiceField";

describe("<ModuleChoiceField />", () => {
  describe("given the lowMatch key", () => {
    it("says from which match the leader is shown", () => {
      renderWithI18n(
        <ModuleChoiceField
          choiceKey="lowMatch"
          module={{ values: [] }}
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByText("Pokaż lidera")).toBeTruthy();

      for (const name of ["Od 50%", "Od 26%", "Zawsze"]) {
        expect(screen.getByRole("radio", { name })).toBeTruthy();
      }
    });
  });

  describe("given the selection and groupBy keys", () => {
    it("are labelled and named by their own choices", () => {
      renderWithI18n(
        <>
          <ModuleChoiceField
            choiceKey="selection"
            module={{ values: [] }}
            onChange={vi.fn()}
          />
          <ModuleChoiceField
            choiceKey="groupBy"
            module={{ values: [] }}
            onChange={vi.fn()}
          />
        </>,
      );

      expect(screen.getByText("Wybór")).toBeTruthy();
      expect(screen.getByText("Powiązane z liderem")).toBeTruthy();
      expect(screen.getByText("Grupuj")).toBeTruthy();
      expect(screen.getByText("Kategoriami")).toBeTruthy();
    });
  });

  describe("given a module that holds a choice", () => {
    it("shows that choice as selected", () => {
      renderWithI18n(
        <ModuleChoiceField
          choiceKey="lowMatch"
          module={{ values: [{ key: "lowMatch", value: "named" }] }}
          onChange={vi.fn()}
        />,
      );

      expect(
        screen
          .getByRole("radio", { name: "Zawsze" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("given a module that leaves the key out", () => {
    it("shows the key's default as selected", () => {
      renderWithI18n(
        <ModuleChoiceField
          choiceKey="lowMatch"
          module={{ values: [] }}
          onChange={vi.fn()}
        />,
      );

      expect(
        screen
          .getByRole("radio", { name: "Od 26%" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("given a value that is not a choice", () => {
    it("reads it as the default", () => {
      renderWithI18n(
        <ModuleChoiceField
          choiceKey="lowMatch"
          module={{ values: [{ key: "lowMatch", value: { pl: "x" } }] }}
          onChange={vi.fn()}
        />,
      );

      expect(
        screen
          .getByRole("radio", { name: "Od 26%" })
          .getAttribute("aria-checked"),
      ).toBe("true");
    });
  });

  describe("when another choice is pressed", () => {
    it("hands its id on", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <ModuleChoiceField
          choiceKey="lowMatch"
          module={{ values: [] }}
          onChange={onChange}
        />,
      );
      fireEvent.click(screen.getByRole("radio", { name: "Zawsze" }));

      expect(onChange).toHaveBeenCalledWith("named");
    });
  });
});
