import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalDocument } from "./LegalDocument";
import { LEGAL_DOCUMENT } from "./LegalDocument.fixtures";
import type { LegalDocumentProps } from "./LegalDocument.types";

const renderDocument = (props: Partial<LegalDocumentProps> = {}) =>
  renderWithI18n(
    <MemoryRouter>
      <LegalDocument kind="privacy" document={LEGAL_DOCUMENT} {...props} />
    </MemoryRouter>,
  );

describe("<LegalDocument />", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
    // jsdom has no scrolling; the test of the anchor adds it for itself.
    delete (Element.prototype as Partial<Element>).scrollIntoView;
  });

  describe("given a document", () => {
    it("has one first-level heading, the title of the document", () => {
      renderDocument();

      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: "Polityka prywatności" }),
      ).toBeInTheDocument();
    });

    it("shows the version in force and its dates", () => {
      renderDocument();

      expect(
        screen.getAllByRole("definition").map((value) => value.textContent),
      ).toEqual(["1.1", "5 grudnia 2026", "30 listopada 2026"]);
    });

    it("lists every heading of the body in the table of contents", () => {
      renderDocument();

      const contents = screen.getByRole("navigation", { name: "Spis treści" });

      expect(
        within(contents)
          .getAllByRole("link", { hidden: true })
          .map((link) => link.getAttribute("href")),
      ).toEqual([
        "/#cele-przetwarzania-danych",
        "/#szczegoly",
        "/#uzywane-pliki-cookies",
      ]);
    });

    it("renders the body, then the versions, the other documents and the contact", () => {
      const { container } = renderDocument();

      expect(container.querySelector("article")?.textContent).toMatch(
        /Wstęp dokumentu\.[\s\S]*Historia wersji[\s\S]*Zobacz też:[\s\S]*Masz pytania\?/,
      );
      expect(
        screen.getByRole("heading", {
          level: 2,
          name: "Używane pliki cookies",
        }),
      ).toHaveAttribute("id", "uzywane-pliki-cookies");
    });

    it("links the other two documents, not this one", () => {
      renderDocument();

      expect(
        within(screen.getByRole("navigation", { name: "Inne dokumenty" }))
          .getAllByRole("link")
          .map((link) => link.textContent),
      ).toEqual(["Regulamin serwisu", "Jak przetwarzamy dane?"]);
    });
  });

  describe("given any document", () => {
    it("marks the full text as the target of the link that skips the summary", () => {
      const { container } = renderDocument();

      const text = container.querySelector("#pelna-tresc");

      expect(text).toHaveAttribute("tabindex", "-1");
      expect(text).toHaveTextContent("Spis treści");
      expect(text).toHaveTextContent("Wstęp dokumentu.");
    });
  });

  describe("given a summary", () => {
    it("shows it between the title and the table of contents", () => {
      const { container } = renderDocument({
        summary: <section>Najważniejsze w skrócie</section>,
      });

      expect(container.querySelector("article")?.textContent).toMatch(
        /Polityka prywatności[\s\S]*Najważniejsze w skrócie[\s\S]*Spis treści/,
      );
    });
  });

  describe("given an address with the anchor of a section", () => {
    it("brings that section into view", () => {
      const scrollIntoView = vi.fn();

      Element.prototype.scrollIntoView = scrollIntoView;
      window.history.replaceState(null, "", "/privacy#uzywane-pliki-cookies");
      renderDocument();

      expect(scrollIntoView).toHaveBeenCalledTimes(1);
      expect(scrollIntoView.mock.contexts[0]).toHaveAttribute(
        "id",
        "uzywane-pliki-cookies",
      );
    });
  });
});
