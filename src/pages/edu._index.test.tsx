import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EduPage from "./edu._index";

const renderPage = () =>
  renderWithI18n(
    <MemoryRouter>
      <EduPage />
    </MemoryRouter>,
  );

describe("<EduPage />", () => {
  describe("when opened", () => {
    it("names the page in its one heading of the first level", () => {
      renderPage();

      expect(
        screen.getAllByRole("heading", { level: 1 }).map((h) => h.textContent),
      ).toEqual(["Quizy Edukacyjne"]);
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

    it("ends with the funding marks and the link to the task's description", () => {
      renderPage();

      expect(
        screen.getByRole("link", {
          name: "O projekcie (otwiera się w nowej karcie)",
        }),
      ).toBeInTheDocument();
    });
  });

  describe("while no educational quiz is published", () => {
    it("shows no group of quizzes", () => {
      renderPage();

      expect(
        screen.queryByRole("region", { name: "Quizy edukacyjne" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("region", { name: "Quizy partnerów" }),
      ).not.toBeInTheDocument();
    });
  });
});
