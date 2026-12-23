import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { GlossaryDrawer } from "./GlossaryDrawer";

const search = (text: string) =>
  fireEvent.change(screen.getByRole("searchbox", { name: "Szukaj pojęcia" }), {
    target: { value: text },
  });

const terms = () =>
  screen.getAllByRole("term").map(({ textContent }) => textContent);

describe("<GlossaryDrawer />", () => {
  describe("given the term it is opened from", () => {
    it("is described by the entry of that term, so it is read out with the dialog", () => {
      renderWithI18n(<GlossaryDrawer entryId="poles" onClose={vi.fn()} />);

      expect(
        screen.getByRole("dialog", { name: "Słowniczek" }),
      ).toHaveAccessibleDescription(/^Bieguny/);
    });
  });

  describe("given no term", () => {
    it("has no description", () => {
      renderWithI18n(<GlossaryDrawer onClose={vi.fn()} />);

      expect(
        screen.getByRole("dialog", { name: "Słowniczek" }),
      ).not.toHaveAttribute("aria-describedby");
    });
  });

  describe("when a search is typed", () => {
    it("filters the entries by their term and by their text", () => {
      renderWithI18n(<GlossaryDrawer onClose={vi.fn()} />);

      search("kompas");
      expect(terms()).toEqual(["Awatar", "Kompas", "Moduł wyniku"]);

      search("PRZECIWNYCH");
      expect(terms()).toEqual(["Oś"]);
    });

    it("says so when nothing matches", () => {
      renderWithI18n(<GlossaryDrawer onClose={vi.fn()} />);

      search("xyz");

      expect(screen.queryByRole("term")).toBeNull();
      expect(screen.getByText("Nic nie pasuje do wyszukiwania.")).toBeTruthy();
    });
  });

  describe("when the cross is pressed", () => {
    it("closes", () => {
      const onClose = vi.fn();

      renderWithI18n(<GlossaryDrawer entryId="poles" onClose={onClose} />);
      fireEvent.click(screen.getByRole("button", { name: "Zamknij" }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("given no sample quiz", () => {
    it("leaves its link out", () => {
      renderWithI18n(<GlossaryDrawer onClose={vi.fn()} />);

      expect(screen.queryByRole("link")).toBeNull();
    });
  });
});
