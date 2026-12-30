import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { EDU_GUIDE_PUBLISHED } from "@/constants/edu-guide";
import type { QuizListEntry } from "@/types/quiz-catalogue";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduPage from "./edu._index";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const renderPage = (loaderData: QuizListEntry[] | null = []) =>
  renderWithI18n(
    <MemoryRouter>
      <EduPage loaderData={loaderData} />
    </MemoryRouter>,
  );

describe("<EduPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderPage();

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Quizy edukacyjne"]);
    });

    it("has the uses, the guide, the survey and contact", () => {
      renderPage();

      expect(
        screen
          .getAllByRole("region")
          .map((region) =>
            region.getAttribute("aria-labelledby")
              ? document.getElementById(
                  region.getAttribute("aria-labelledby") ?? "",
                )?.textContent
              : null,
          ),
      ).toEqual(
        expect.arrayContaining([
          "Zastosowania",
          "Dla nauczycieli i liderów",
          "Demokracja Młodych 2027",
          "Chcesz stworzyć quiz ze swoją klasą lub organizacją?",
        ]),
      );
    });

    it("links to the guide's page only while it is published", () => {
      renderPage();

      expect(
        screen.queryAllByRole("link", { name: "Zobacz wszystkie materiały" }),
      ).toHaveLength(EDU_GUIDE_PUBLISHED ? 1 : 0);
    });

    it("ends with the funding marks and the link to the task's description", () => {
      renderPage();

      expect(
        screen.getByRole("link", {
          name: "O projekcie (otwiera się w nowej karcie)",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("given quizzes with the tags of its groups", () => {
    it("lists each group under its heading and no other quiz", () => {
      renderPage(getPreparedQuizEntries());

      const readHrefs = (name: string) =>
        within(screen.getByRole("region", { name }))
          .getAllByRole("link")
          .map((link) => link.getAttribute("href"));

      expect(readHrefs("Quizy edukacyjne")).toEqual([
        "/quizzes/przyszlosc-europy",
        "/quizzes/samorzad-jak-urzadzilbys-swoja-mala-ojczyzne",
        "/quizzes/historia-dylematy-przeszlosci",
      ]);
      expect(readHrefs("Quizy partnerów")).toHaveLength(7);
      expect(readHrefs("Quizy partnerów")).not.toContain("/quizzes/qt-2025");
    });
  });

  describe("while the quizzes are read", () => {
    it.each([
      ["no list", null],
      ["an empty list", []],
    ])("holds their place on a page built with %s", (_, built) => {
      const { container } = renderPage(built);

      expect(container.querySelector("[aria-busy='true']")).not.toBeNull();
    });
  });

  describe("while no educational quiz is published", () => {
    it("shows no group of quizzes", () => {
      renderPage(
        getPreparedQuizEntries().map((quiz) => ({
          ...quiz,
          specialTags: ["listing"],
        })),
      );

      expect(
        screen.queryByRole("region", { name: "Quizy edukacyjne" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Quizy partnerów" }),
      ).not.toBeInTheDocument();
    });
  });
});
