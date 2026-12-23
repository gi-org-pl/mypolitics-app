import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ResultModuleDraft } from "@/types/quiz-draft";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ModuleTextField } from "./ModuleTextField";

const MODULE: { values: ResultModuleDraft["values"] } = {
  values: [
    { key: "description", value: { pl: "Opis", en: "Description" } },
    { key: "label.link", value: { pl: "Program" } },
  ],
};

describe("<ModuleTextField />", () => {
  describe("given the description key", () => {
    it("shows the text of the language in a box labelled 'Opis dla uczestnika'", () => {
      renderWithI18n(
        <ModuleTextField
          textKey="description"
          module={MODULE}
          lang="pl"
          onChange={vi.fn()}
        />,
      );

      const box = screen.getByLabelText("Opis dla uczestnika");

      expect(box.tagName).toBe("TEXTAREA");
      expect((box as HTMLTextAreaElement).value).toBe("Opis");
    });

    it("shows the example for an empty box", () => {
      renderWithI18n(
        <ModuleTextField
          textKey="description"
          module={{ values: [] }}
          lang="pl"
          onChange={vi.fn()}
        />,
      );

      expect(
        screen.getByPlaceholderText("Jak liczymy ten wynik i co oznacza."),
      ).toBeTruthy();
    });
  });

  describe("given the label.link key", () => {
    it("is a one-line box with a hint on where the link goes", () => {
      renderWithI18n(
        <ModuleTextField
          textKey="label.link"
          module={MODULE}
          lang="pl"
          onChange={vi.fn()}
        />,
      );

      const box = screen.getByLabelText("Tekst przycisku");

      expect(box.tagName).toBe("INPUT");
      expect((box as HTMLInputElement).value).toBe("Program");
      expect(screen.getByPlaceholderText("Strona internetowa")).toBeTruthy();
      expect(
        screen.getByText("Link to „Strona internetowa” z karty orientacji."),
      ).toBeTruthy();
    });
  });

  describe("given the label.empty key", () => {
    it("is labelled 'Tekst, gdy pusto' and has no hint", () => {
      renderWithI18n(
        <ModuleTextField
          textKey="label.empty"
          module={{ values: [] }}
          lang="pl"
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByLabelText("Tekst, gdy pusto")).toBeTruthy();
      expect(screen.getByPlaceholderText("Brak wyników")).toBeTruthy();
      expect(screen.queryByText(/Link to/)).toBeNull();
    });
  });

  describe("when a text is typed", () => {
    it("hands on the text of every language with the typed one replaced", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <ModuleTextField
          textKey="description"
          module={MODULE}
          lang="pl"
          onChange={onChange}
        />,
      );
      fireEvent.change(screen.getByLabelText("Opis dla uczestnika"), {
        target: { value: "Nowy opis" },
      });

      expect(onChange).toHaveBeenCalledWith({
        en: "Description",
        pl: "Nowy opis",
      });
    });
  });

  describe("when the only text is emptied", () => {
    it("hands on nothing so that the key is taken out", () => {
      const onChange = vi.fn();

      renderWithI18n(
        <ModuleTextField
          textKey="label.link"
          module={MODULE}
          lang="pl"
          onChange={onChange}
        />,
      );
      fireEvent.change(screen.getByLabelText("Tekst przycisku"), {
        target: { value: "" },
      });

      expect(onChange).toHaveBeenCalledWith(undefined);
    });
  });

  describe("given any text of a module", () => {
    it.each([
      ["description", "Opis dla uczestnika"],
      ["label.link", "Tekst przycisku"],
    ] as const)("takes no more of %s than the API does", (textKey, label) => {
      renderWithI18n(
        <ModuleTextField
          textKey={textKey}
          module={MODULE}
          lang="pl"
          onChange={vi.fn()}
        />,
      );

      expect(screen.getByLabelText(label).getAttribute("maxlength")).toBe(
        "5000",
      );
    });
  });
});
