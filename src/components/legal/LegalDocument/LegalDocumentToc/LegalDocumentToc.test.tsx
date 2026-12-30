import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocumentToc } from "./LegalDocumentToc";

const HEADINGS = [
  { id: "cele", text: "Cele przetwarzania danych", level: 2 },
  { id: "szczegoly", text: "Szczegóły", level: 3 },
  { id: "prawa", text: "Prawa użytkownika", level: 2 },
];

const renderToc = () =>
  renderWithI18n(
    <MemoryRouter initialEntries={["/privacy"]}>
      <LegalDocumentToc headings={HEADINGS} />
    </MemoryRouter>,
  );

const getList = () =>
  within(screen.getByRole("navigation", { name: "Spis treści" })).getByRole(
    "list",
    { hidden: true },
  );

const getLinks = () => within(getList()).getAllByRole("link", { hidden: true });

describe("<LegalDocumentToc />", () => {
  describe("given the headings of a document", () => {
    it("links each heading to its anchor, in order, with its text", () => {
      renderToc();

      expect(getLinks().map((link) => link.textContent)).toEqual([
        "Cele przetwarzania danych",
        "Szczegóły",
        "Prawa użytkownika",
      ]);
      expect(getLinks().map((link) => link.getAttribute("href"))).toEqual([
        "/privacy#cele",
        "/privacy#szczegoly",
        "/privacy#prawa",
      ]);
    });

    it("indents the parts of a section", () => {
      renderToc();

      expect(
        within(getList())
          .getAllByRole("listitem", { hidden: true })
          .map((item) => item.className),
      ).toEqual(["", "pl-4", ""]);
    });

    it("underlines the button that unfolds it on a phone under the pointer", () => {
      renderToc();

      expect(screen.getByRole("button", { name: "Spis treści" })).toHaveClass(
        "hover:underline",
      );
    });

    it("shows keyboard focus on every link as the shared outline", () => {
      renderToc();

      for (const link of getLinks()) {
        expect(link).toHaveClass(...FOCUS_CLASS_NAME.split(" "));
      }
    });
  });

  describe("given a narrow window, before the button is pressed", () => {
    it("keeps the list folded, and the button says so and points at it", () => {
      renderToc();

      const button = screen.getByRole("button", { name: "Spis treści" });

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveAttribute("aria-controls", getList().id);
      expect(getList()).toHaveClass("hidden", "md:flex");
    });
  });

  describe("when the button is pressed", () => {
    it("unfolds the list, and folds it again on a second press", () => {
      renderToc();

      const button = screen.getByRole("button", { name: "Spis treści" });

      fireEvent.click(button);

      expect(button).toHaveAttribute("aria-expanded", "true");
      expect(getList()).toHaveClass("flex");
      expect(getList()).not.toHaveClass("hidden");

      fireEvent.click(button);

      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(getList()).toHaveClass("hidden");
    });
  });
});
