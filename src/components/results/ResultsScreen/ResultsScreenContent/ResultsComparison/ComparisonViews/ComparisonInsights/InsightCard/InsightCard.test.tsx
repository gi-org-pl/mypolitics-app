import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  groupDiffer,
  pairAgree,
  people,
  questionsOnly,
} from "../ComparisonInsights.fixtures";
import { InsightCard } from "./InsightCard";
import type { InsightCardProps } from "./InsightCard.types";

const renderCard = (props: Partial<InsightCardProps> = {}) => {
  const onFooterClick = vi.fn();

  renderWithI18n(
    <InsightCard
      title="Tu się zgadzacie"
      side={pairAgree}
      people={people.slice(0, 2)}
      footer="Wszystkie zgodne (17)"
      onFooterClick={onFooterClick}
      {...props}
    />,
  );

  return { onFooterClick };
};

describe("<InsightCard />", () => {
  describe("given orientations and questions", () => {
    it("is a card named by its title, with both parts", () => {
      renderCard();

      expect(
        screen.getByRole("region", { name: "Tu się zgadzacie" }),
      ).toBeVisible();
      expect(screen.getByRole("heading", { name: "Orientacje" })).toBeVisible();
      expect(screen.getByRole("heading", { name: "Pytania" })).toBeVisible();
      expect(screen.getByText("Prounijność")).toBeVisible();
      expect(
        screen.getByText(
          "Władza sądownicza powinna być niezależna od parlamentu.",
        ),
      ).toBeVisible();
    });

    it("opens every question of its side from the footer", () => {
      const { onFooterClick } = renderCard();

      fireEvent.click(
        screen.getByRole("button", { name: "Wszystkie zgodne (17)" }),
      );

      expect(onFooterClick).toHaveBeenCalledOnce();
    });
  });

  describe("given questions only", () => {
    it("has no orientations part", () => {
      renderCard({ side: questionsOnly });

      expect(
        screen.queryByRole("heading", { name: "Orientacje" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("heading", { name: "Pytania" })).toBeVisible();
    });
  });

  describe("given a group", () => {
    it("draws the range of each orientation", () => {
      renderCard({ side: groupDiffer, people });

      expect(screen.getByText("15-85%")).toBeVisible();
    });
  });
});
