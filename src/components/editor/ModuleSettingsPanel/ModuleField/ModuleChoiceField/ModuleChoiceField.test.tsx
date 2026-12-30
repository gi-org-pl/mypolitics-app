import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleChoiceField } from "./ModuleChoiceField";

describe("<ModuleChoiceField />", () => {
  describe("given the lowMatch key", () => {
    it("is labelled 'Słaby wynik' and offers its two choices", () => {
      renderWithI18n(
        <ModuleChoiceField
          choiceKey="lowMatch"
          module={{ values: [] }}
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByText("Słaby wynik")).toBeTruthy();
      expect(screen.getByText("Brak dopasowania")).toBeTruthy();
      expect(screen.getByText("Pokaż lidera")).toBeTruthy();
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

  describe("given the axisScale key", () => {
    it.each([
      [[], "Razem 100%"],
      [[{ key: "axisScale", value: "separate" }], "Każda osobno"],
    ])("shows how %j reads the two sides of an axis", (values, choice) => {
      renderWithI18n(
        <ModuleChoiceField
          choiceKey="axisScale"
          module={{ values }}
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByText("Procenty stron")).toBeTruthy();
      expect(screen.getAllByRole("radio")).toHaveLength(2);
      expect(
        screen
          .getByRole("radio", { name: choice })
          .getAttribute("aria-checked"),
      ).toBe("true");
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
          .getByRole("radio", { name: "Pokaż lidera" })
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
          .getByRole("radio", { name: "Brak dopasowania" })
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
          .getByRole("radio", { name: "Brak dopasowania" })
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
      fireEvent.click(screen.getByRole("radio", { name: "Pokaż lidera" }));

      expect(onChange).toHaveBeenCalledWith("named");
    });
  });
});
