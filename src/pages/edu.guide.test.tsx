import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { EDU_GUIDE_PUBLISHED } from "@/constants/edu-guide";
import { PATHS } from "@/constants/paths";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduGuidePage, { clientLoader, loader } from "./edu.guide";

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

const getRedirect = (run: () => unknown) => {
  try {
    run();
  } catch (thrown) {
    return thrown instanceof Response ? thrown : undefined;
  }

  return undefined;
};

describe("the loaders of the guide page", () => {
  it.each([
    ["loader", loader],
    ["clientLoader", clientLoader],
  ])(
    "send the %s to the section's landing while the guide is hidden",
    (_, run) => {
      const response = getRedirect(run);

      if (EDU_GUIDE_PUBLISHED) expect(response).toBeUndefined();
      else {
        expect(response?.status).toBe(302);
        expect(response?.headers.get("Location")).toBe(PATHS.edu);
      }
    },
  );
});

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
