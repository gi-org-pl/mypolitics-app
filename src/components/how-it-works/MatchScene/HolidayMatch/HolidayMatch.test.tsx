import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getCharacterRanking } from "@/utils/how-it-works/getCharacterRanking";
import { createHolidayExample } from "@/utils/vitest/how-it-works/createHolidayExample";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HolidayMatch } from "./HolidayMatch";

describe("<HolidayMatch />", () => {
  describe("given the sample answers", () => {
    it("names the best match and lists everyone's percent", () => {
      renderWithI18n(
        <HolidayMatch
          ranking={getCharacterRanking(createHolidayExample().result)}
        />,
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "Taterniczka",
      );
      for (const percent of ["60%", "50%", "30%", "20%"]) {
        expect(screen.getByText(percent)).toBeInTheDocument();
      }
    });
  });

  describe("given no points for anyone", () => {
    it("names nobody", () => {
      renderWithI18n(
        <HolidayMatch
          ranking={getCharacterRanking(createHolidayExample({}).result)}
        />,
      );

      expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
        "Brak dopasowania",
      );
    });
  });
});
