import { screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { EDU_SCENARIOS } from "@/constants/edu";
import type { EduScenarioCard } from "@/types/edu";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduScenariosCard } from "./EduScenariosCard";

const [NEIGHBOURS] = EDU_SCENARIOS;

const renderCard = (card: EduScenarioCard) =>
  renderWithI18n(
    <MemoryRouter>
      <ul>
        <EduScenariosCard card={card} />
      </ul>
    </MemoryRouter>,
  );

describe("<EduScenariosCard />", () => {
  describe("given a scenario alone", () => {
    it("shows its title, topic, audience and length, and no file", () => {
      renderCard({ scenario: NEIGHBOURS });

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Polska i jej sąsiedzi",
        }),
      ).toBeInTheDocument();
      expect(
        screen.getByText(
          "Sprawy międzynarodowe · Klasa VIII szkoły podstawowej · 45 min",
        ),
      ).toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
    });
  });

  describe("given its quiz and its files", () => {
    it("adds the quiz's card and both downloads", () => {
      renderCard({
        scenario: NEIGHBOURS,
        quiz: createCatalogueQuiz({ slug: "europa", name: "Europa" }),
        scenarioUrl: "https://x/scenariusz.pdf",
        worksheetUrl: "https://x/karta.pdf",
      });

      expect(
        screen.getByRole("link", { name: "Scenariusz PDF" }),
      ).toHaveAttribute("href", "https://x/scenariusz.pdf");
      expect(
        screen.getByRole("link", { name: "Karta pracy PDF" }),
      ).toHaveAttribute("href", "https://x/karta.pdf");
      expect(
        screen
          .getAllByRole("link")
          .some((link) => link.getAttribute("href") === "/quizzes/europa"),
      ).toBe(true);
    });
  });
});
