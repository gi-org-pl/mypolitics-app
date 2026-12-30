import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getTopicWeights } from "@/utils/how-it-works/getTopicWeights";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { WeightCard } from "./WeightCard";

const renderCard = (importantIds: string[]) => {
  const [topic] = getTopicWeights(createHolidayExample().quiz, importantIds);
  const { container } = renderWithI18n(<WeightCard topic={topic} />);

  return {
    getDiscCount: () =>
      container.querySelectorAll('[data-given="true"]').length,
  };
};

describe("<WeightCard />", () => {
  describe("given a topic that is not important", () => {
    it("draws the points of the answer", () => {
      const { getDiscCount } = renderCard([]);

      expect(screen.getByAltText("Zdecydowanie za")).toBeInTheDocument();
      expect(screen.getByText("2 punkty")).toBeInTheDocument();
      expect(getDiscCount()).toBe(2);
      expect(screen.queryByText("×1,5")).not.toBeInTheDocument();
    });
  });

  describe("given an important topic", () => {
    it("draws the weight and the point it adds", () => {
      const { getDiscCount } = renderCard(["place"]);

      expect(screen.getByText("×1,5")).toBeInTheDocument();
      expect(screen.getByText("3 punkty")).toBeInTheDocument();
      expect(getDiscCount()).toBe(3);
    });
  });
});
