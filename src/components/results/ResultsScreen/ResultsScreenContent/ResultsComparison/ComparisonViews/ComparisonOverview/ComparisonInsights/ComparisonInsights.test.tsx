import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DifferenceFilter } from "@/types/comparison";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import {
  friendComparison,
  groupComparison,
  linkedComparison,
  moduleTaker,
  SECOND_FRIEND_ID,
} from "../../../ResultsComparison.fixtures";
import type { ComparingState } from "../../../ResultsComparison.types";
import { ComparisonInsights } from "./ComparisonInsights";

const renderInsights = (comparison: ComparingState = friendComparison) => {
  const onShowQuestions = vi.fn();

  renderWithI18n(
    <ComparisonInsights
      {...moduleTaker}
      comparison={comparison}
      onShowQuestions={onShowQuestions}
    />,
  );

  return { onShowQuestions };
};

describe("<ComparisonInsights />", () => {
  describe("given one friend", () => {
    it("draws the two cards of a pair, with the count of each side", () => {
      renderInsights();

      expect(
        screen.getByRole("region", { name: "Tu się zgadzacie" }),
      ).toBeVisible();
      expect(
        screen.getByRole("region", { name: "Tu się różnicie" }),
      ).toBeVisible();
      expect(
        screen.getByRole("button", { name: "Wszystkie zgodne (1)" }),
      ).toBeVisible();
      expect(
        screen.getByRole("button", { name: "Wszystkie różnice (3)" }),
      ).toBeVisible();
    });

    it("opens the questions of a side from its footer", () => {
      const { onShowQuestions } = renderInsights();

      fireEvent.click(
        screen.getByRole("button", { name: "Wszystkie różnice (3)" }),
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Wszystkie zgodne (1)" }),
      );

      expect(onShowQuestions.mock.calls).toEqual([
        [DifferenceFilter.Difference],
        [DifferenceFilter.Agreement],
      ]);
    });
  });

  describe("given a friend who answered as the taker did", () => {
    it("draws nothing they differ on, and says that no question is one", () => {
      const twin = groupComparison.friends.filter(
        ({ result }) => result.id === SECOND_FRIEND_ID,
      );

      renderInsights({ ...friendComparison, other: twin[0], friends: twin });

      const card = within(
        screen.getByRole("region", { name: "Tu się różnicie" }),
      );

      expect(card.queryByRole("list")).not.toBeInTheDocument();
      expect(
        card.getByRole("button", { name: "Wszystkie różnice (0)" }),
      ).toBeVisible();
    });
  });

  describe("given a group", () => {
    it("draws the cards of a group", () => {
      renderInsights(groupComparison);

      expect(
        screen.getByRole("region", { name: "Tu się wszyscy zgadzacie" }),
      ).toBeVisible();
      expect(
        screen.getByRole("region", { name: "Tu najbardziej się różnicie" }),
      ).toBeVisible();
    });
  });

  describe("given a link opened by someone who is not in it", () => {
    it("speaks of the people, not to them", () => {
      renderInsights(linkedComparison);

      expect(
        screen.getByRole("region", { name: "Tu się wszyscy zgadzają" }),
      ).toBeVisible();
      expect(
        screen.getByRole("region", { name: "Tu najbardziej się różnią" }),
      ).toBeVisible();
    });
  });
});
