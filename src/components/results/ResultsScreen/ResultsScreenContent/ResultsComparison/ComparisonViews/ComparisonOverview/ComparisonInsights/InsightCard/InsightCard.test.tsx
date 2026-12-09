import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  groupDiffer,
  others,
  pairAgree,
  people,
  questionsOnly,
} from "../ComparisonInsights.fixtures";
import { InsightCard } from "./InsightCard";
import type { InsightCardProps } from "./InsightCard.types";

const MARK_URL = "tick.svg";

const renderCard = (props: Partial<InsightCardProps> = {}) => {
  const onFooterClick = vi.fn();

  renderWithI18n(
    <InsightCard
      title="Tu się zgadzacie"
      markUrl={MARK_URL}
      side={pairAgree}
      people={people.slice(0, 2)}
      others={others.slice(0, 1)}
      footer="Wszystkie zgodne (17)"
      onFooterClick={onFooterClick}
      {...props}
    />,
  );

  return { onFooterClick };
};

describe("<InsightCard />", () => {
  describe("given orientations and questions", () => {
    it("is a card named by its title, its mark beside the title", () => {
      renderCard();

      const card = screen.getByRole("region", { name: "Tu się zgadzacie" });

      expect(card).toBeVisible();
      expect(card.querySelector(`img[src="${MARK_URL}"]`)).toHaveAttribute(
        "alt",
        "",
      );
    });

    it("draws each orientation as a bar with the other side on it, and no subheads", () => {
      renderCard();

      expect(
        screen.getByRole("img", {
          name: "Prounijność: 76%, porównanie z Znajomy A: 80%",
        }),
      ).toBeVisible();
      expect(
        screen.queryByRole("heading", { level: 3 }),
      ).not.toBeInTheDocument();
    });

    it("draws each question with everyone's answers", () => {
      renderCard();

      expect(
        screen.getByText(
          "Władza sądownicza powinna być niezależna od parlamentu.",
        ),
      ).toBeVisible();
      expect(screen.getByTestId("answer-words")).toHaveTextContent(
        "Ty: Zdecydowanie za. Znajomy A: Zdecydowanie za.",
      );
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
    it("draws no bar", () => {
      renderCard({ side: questionsOnly });

      expect(screen.queryByTestId("ranked-row-name")).not.toBeInTheDocument();
      expect(screen.getByTestId("answer-words")).toBeInTheDocument();
    });
  });

  describe("given a group", () => {
    it("draws everyone but the taker as a marker on the bar", () => {
      renderCard({ side: groupDiffer, people, others });

      expect(screen.getAllByTestId("universal-axis-group-marker")).toHaveLength(
        2,
      );
    });
  });

  describe("given no footer handler", () => {
    it("draws no footer", () => {
      renderCard({ onFooterClick: undefined });

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });
});
