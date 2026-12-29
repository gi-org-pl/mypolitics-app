import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduGuidePage from "./edu.guide";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const renderPage = () =>
  renderWithI18n(
    <MemoryRouter>
      <EduGuidePage loaderData={getPreparedQuizEntries()} />
    </MemoryRouter>,
  );

describe("<EduGuidePage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderPage();

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Poradnik myPolitics dla nauczyciela WOS i organizacji"]);
    });

    it("has who it is for, the lesson, the materials, the scenarios, the chapters and the outcomes", () => {
      renderPage();

      for (const name of [
        "Dla kogo",
        "Lekcja z quizem krok po kroku",
        "Co dostajesz do lekcji",
        "Scenariusze lekcji",
        "Co jest w poradniku",
        "Po lekcji uczeń",
      ]) {
        expect(screen.getByRole("region", { name })).toBeInTheDocument();
      }
    });

    it("ends with the funding marks", () => {
      renderPage();

      expect(
        screen.getByRole("link", {
          name: "O projekcie (otwiera się w nowej karcie)",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("while no file is uploaded", () => {
    it("offers no download and lists no files", () => {
      renderPage();

      expect(
        screen.queryByRole("link", { name: /Pobierz poradnik/ }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Materiały do pobrania" }),
      ).not.toBeInTheDocument();
    });
  });
});
