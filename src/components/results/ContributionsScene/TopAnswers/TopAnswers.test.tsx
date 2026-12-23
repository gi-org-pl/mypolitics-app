import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ResolvedNolanContributions } from "@/types/results";
import {
  NOTHING_MOVED,
  RESULT_CONTRIBUTIONS,
} from "@/utils/compass/contributions/resolvedContributions.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { TopAnswers } from "./TopAnswers";

const renderAnswers = (contributions: ResolvedNolanContributions) =>
  renderWithI18n(
    <TopAnswers
      contributions={contributions}
      horizontalName="gospodarczo"
      verticalName="światopoglądowo"
    />,
  );

describe("<TopAnswers />", () => {
  describe("given answers that moved both axes", () => {
    it("lists them under the name of each axis", () => {
      renderAnswers(RESULT_CONTRIBUTIONS);

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Odpowiedzi, które przesunęły Cię najbardziej",
        }),
      ).toBeInTheDocument();
      expect(
        screen
          .getAllByRole("heading", { level: 4 })
          .map(({ textContent }) => textContent),
      ).toEqual(["Gospodarczo", "Światopoglądowo"]);
    });
  });

  describe("given an axis that no answer moved", () => {
    it("leaves it out", () => {
      renderAnswers({
        ...RESULT_CONTRIBUTIONS,
        vertical: { answers: [], tiedCount: 0 },
      });

      expect(screen.getAllByRole("heading", { level: 4 })).toHaveLength(1);
    });
  });

  describe("given a result whose answers moved nothing", () => {
    it("draws nothing", () => {
      const { container } = renderAnswers(NOTHING_MOVED);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
