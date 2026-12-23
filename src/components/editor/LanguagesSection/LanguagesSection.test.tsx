import { act, fireEvent, screen, within } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LanguagesSection } from "./LanguagesSection";
import type { LanguagesSectionProps } from "./LanguagesSection.types";

const renderSection = (
  languages: LanguagesSectionProps["languages"],
  title?: string,
) => {
  const onAdd = vi.fn();
  const onRemove = vi.fn();

  renderWithI18n(
    <LanguagesSection
      languages={languages}
      title={title}
      onAdd={onAdd}
      onRemove={onRemove}
    />,
  );

  return { onAdd, onRemove };
};

const rows = () =>
  within(screen.getByRole("list"))
    .getAllByRole("listitem")
    .map((row) => row.textContent);

describe("<LanguagesSection />", () => {
  describe("given a quiz in one language", () => {
    it("lists it as the default one, with nothing to remove", () => {
      renderSection({ default: "pl", supported: ["pl"] });

      expect(screen.getByRole("region", { name: "Języki" })).toBeTruthy();
      expect(screen.getByRole("heading").textContent).toBe("Języki");
      expect(rows()).toEqual(["polskigłówny"]);
      expect(screen.queryByRole("button", { name: /^Usuń/ })).toBeNull();
      expect(screen.getByRole("button", { name: "Dodaj język" })).toBeTruthy();
    });
  });

  describe("given a title from the editor", () => {
    it("shows it in place of the plain one", () => {
      renderSection({ default: "pl", supported: ["pl"] }, "Języki quizu");

      expect(screen.getByRole("heading").textContent).toBe("Języki quizu");
    });
  });

  describe("given a quiz in two languages", () => {
    it("lists both in their order, the default one marked", () => {
      renderSection({ default: "pl", supported: ["pl", "en"] });

      expect(rows()).toEqual(["polskigłówny", "angielski"]);
    });

    it("The default language cannot be removed", () => {
      renderSection({ default: "en", supported: ["pl", "en"] });

      expect(screen.getByRole("button", { name: "Usuń: polski" })).toBeTruthy();
      expect(
        screen.queryByRole("button", { name: "Usuń: angielski" }),
      ).toBeNull();
    });
  });

  describe("when a language is removed", () => {
    it("asks first, and removes it after the confirmation", () => {
      const { onRemove } = renderSection({
        default: "pl",
        supported: ["pl", "en"],
      });

      fireEvent.click(screen.getByRole("button", { name: "Usuń: angielski" }));

      const dialog = screen.getByRole("dialog");

      expect(dialog.textContent).toContain("Usunąć język „angielski”?");
      expect(dialog.textContent).toContain(
        "Zniknie razem ze wszystkimi tekstami quizu w tym języku.",
      );
      expect(onRemove).not.toHaveBeenCalled();

      fireEvent.keyDown(
        within(dialog).getByRole("slider", { name: "Przesuń, aby usunąć" }),
        { key: "Enter" },
      );

      expect(onRemove).toHaveBeenCalledWith("en");
    });

    it("keeps it when the confirmation is cancelled", () => {
      const { onRemove } = renderSection({
        default: "pl",
        supported: ["pl", "en"],
      });

      fireEvent.click(screen.getByRole("button", { name: "Usuń: angielski" }));
      fireEvent.click(
        within(screen.getByRole("dialog")).getByRole("button", {
          name: "Anuluj",
        }),
      );

      expect(onRemove).not.toHaveBeenCalled();
    });
  });

  describe("when a language is added", () => {
    it("offers only the languages the quiz does not have yet", () => {
      const { onAdd } = renderSection({ default: "pl", supported: ["pl"] });

      fireEvent.keyDown(screen.getByRole("button", { name: "Dodaj język" }), {
        key: "Enter",
      });

      expect(
        screen.getAllByRole("menuitem").map((item) => item.textContent),
      ).toEqual(["angielski", "ukraiński", "niemiecki"]);

      fireEvent.click(screen.getByRole("menuitem", { name: "ukraiński" }));

      expect(onAdd).toHaveBeenCalledWith("uk");
    });
  });

  describe("given a quiz with every language of the table", () => {
    it("has no 'Dodaj język'", () => {
      renderSection({ default: "pl", supported: ["pl", "en", "uk", "de"] });

      expect(screen.queryByRole("button", { name: "Dodaj język" })).toBeNull();
    });
  });

  describe("when the removed language is gone", () => {
    it("moves the focus to the section", () => {
      const Section = () => {
        const [supported, setSupported] = useState(["pl", "en"]);

        return (
          <LanguagesSection
            languages={{ default: "pl", supported }}
            onAdd={vi.fn()}
            onRemove={(code) =>
              setSupported(supported.filter((each) => each !== code))
            }
          />
        );
      };
      renderWithI18n(<Section />);
      const button = screen.getByRole("button", { name: "Usuń: angielski" });

      act(() => button.focus());
      fireEvent.click(button);
      fireEvent.keyDown(screen.getByRole("slider"), { key: "Enter" });

      expect(rows()).toHaveLength(1);
      expect(screen.getByRole("region", { name: "Języki" })).toHaveFocus();
    });
  });
});
