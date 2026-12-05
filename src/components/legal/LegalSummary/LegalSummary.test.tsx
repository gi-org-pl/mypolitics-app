import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { LEGAL_DOCUMENT_TEXT_ID } from "@/constants/legal";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { LegalSummary } from "./LegalSummary";

const HEADINGS = [
  { id: "cele", text: "Cele przetwarzania danych", level: 2 },
  { id: "prawa", text: "Prawa użytkownika", level: 2 },
];

const ITEMS = [
  {
    icon: "purpose" as const,
    heading: "Po co",
    text: "Do prowadzenia kont.",
    section: "cele",
  },
  {
    icon: "rights" as const,
    heading: "Twoje prawa",
    text: "Możesz żądać dostępu do danych.",
    section: "prawa",
  },
];

describe("<LegalSummary />", () => {
  describe("given the points of a document", () => {
    it("is a section named by its heading", () => {
      renderWithI18n(
        <MemoryRouter>
          <LegalSummary items={ITEMS} headings={HEADINGS} />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("region", { name: "Najważniejsze w skrócie" }),
      ).toBeInTheDocument();
    });

    it("lists the points in order, each linked to its section", () => {
      renderWithI18n(
        <MemoryRouter>
          <LegalSummary items={ITEMS} headings={HEADINGS} />
        </MemoryRouter>,
      );

      const list = screen.getByRole("list", { name: "Najważniejsze punkty" });

      expect(
        within(list)
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual(["Po co", "Twoje prawa"]);
      expect(
        within(list)
          .getAllByRole("link")
          .map((link) => [link.textContent, link.getAttribute("href")]),
      ).toEqual([
        ["Cele przetwarzania danych", "/#cele"],
        ["Prawa użytkownika", "/#prawa"],
      ]);
    });

    it("offers a way past it to the full text", () => {
      renderWithI18n(
        <MemoryRouter>
          <LegalSummary items={ITEMS} headings={HEADINGS} />
        </MemoryRouter>,
      );

      expect(
        screen.getByRole("link", { name: "Przejdź do pełnego dokumentu" }),
      ).toHaveAttribute("href", `/#${LEGAL_DOCUMENT_TEXT_ID}`);
    });

    it("says that only the full document is binding", () => {
      renderWithI18n(
        <MemoryRouter>
          <LegalSummary items={ITEMS} headings={HEADINGS} />
        </MemoryRouter>,
      );

      expect(
        screen.getByText(
          "To skrót najważniejszych informacji. Wiążąca jest pełna treść dokumentu poniżej.",
        ),
      ).toBeInTheDocument();
    });
  });

  describe("given a document without a summary", () => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(
        <MemoryRouter>
          <LegalSummary items={[]} headings={HEADINGS} />
        </MemoryRouter>,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
