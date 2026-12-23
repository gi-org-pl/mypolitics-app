import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { FundingClause } from "./FundingClause";

describe("<FundingClause />", () => {
  describe("under the marking of a grant", () => {
    it("says who answers for the content and links the task in a new tab", () => {
      renderWithI18n(<FundingClause />);

      expect(
        screen.getByText(/wyrażają wyłącznie poglądy ich autorów/),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", {
          name: "O projekcie (otwiera się w nowej karcie)",
        }),
      ).toHaveAttribute("href", PATHS.generacjaInnowacjaGrants);
    });
  });
});
