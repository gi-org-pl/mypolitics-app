import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingFacts } from "./EditorLandingFacts";

describe("<EditorLandingFacts />", () => {
  describe("when it is rendered", () => {
    it("is a section of myPolitics' numbers, each with what it counts", () => {
      renderWithI18n(<EditorLandingFacts />);

      const section = screen.getByRole("region", {
        name: "myPolitics w liczbach",
      });

      expect(
        within(section)
          .getAllByRole("listitem")
          .map((item) => item.textContent),
      ).toEqual([
        "1,5 mln+osób rozwiązało Quiz Tożsamościowy myPolitics",
        "100 000+osób w tygodniu przed wyborami w 2019 roku",
        "Od 2018pomagamy ludziom poznać własne poglądy",
      ]);
    });
  });
});
