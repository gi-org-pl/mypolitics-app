import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduBand } from "./EduBand";

const FACTS = [
  { key: "chapters", icon: "/book.svg", label: "6 rozdziałów" },
  { key: "length", icon: "/clock.svg", label: "Lekcja 45 min" },
];

describe("<EduBand />", () => {
  describe("given a title, a line and facts", () => {
    it("names the page in its heading of the first level and shows the rest", () => {
      renderWithI18n(
        <EduBand
          slug="poradnik"
          title="Poradnik"
          lead="Jak przeprowadzić quiz."
          facts={FACTS}
        />,
      );

      expect(
        screen.getByRole("heading", { level: 1, name: "Poradnik" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Jak przeprowadzić quiz.")).toBeInTheDocument();
      expect(screen.getByText("6 rozdziałów")).toBeInTheDocument();
      expect(screen.getByText("Lekcja 45 min")).toBeInTheDocument();
    });
  });

  describe("given an action", () => {
    it("shows it under the facts", () => {
      renderWithI18n(
        <EduBand
          slug="poradnik"
          title="Poradnik"
          lead="Jak przeprowadzić quiz."
          facts={FACTS}
          action={<a href="/plik.pdf">Pobierz</a>}
        />,
      );

      expect(screen.getByRole("link", { name: "Pobierz" })).toBeInTheDocument();
    });
  });
});
