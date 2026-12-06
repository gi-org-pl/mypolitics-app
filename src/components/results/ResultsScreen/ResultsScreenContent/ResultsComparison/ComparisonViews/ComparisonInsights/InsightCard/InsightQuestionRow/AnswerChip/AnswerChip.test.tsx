import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { people } from "../../../ComparisonInsights.fixtures";
import { AnswerChip } from "./AnswerChip";

describe("<AnswerChip />", () => {
  describe("given an answer and who chose it", () => {
    it("shows the icons of those people, at the smallest size, then the answer", () => {
      renderWithI18n(
        <ul>
          <AnswerChip text="Zdecydowanie za" people={people.slice(0, 2)} />
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent("Zdecydowanie za");
      expect(screen.getByRole("img", { name: "Znajomy A" })).toHaveClass(
        "size-5",
      );
      expect(screen.getAllByRole("img")).toHaveLength(2);
    });
  });
});
