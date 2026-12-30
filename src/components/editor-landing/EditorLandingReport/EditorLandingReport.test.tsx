import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ENERGY_QUIZ } from "@/constants/editor-landing-quizzes";
import { PATHS } from "@/constants/paths";
import { getLandingQuizzes } from "@/utils/editor-landing/getLandingQuizzes";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingReport } from "./EditorLandingReport";

const renderSection = () => {
  renderWithI18n(
    <EditorLandingReport
      quiz={getLandingQuizzes([ENERGY_QUIZ]).lead}
      text="Przygotujemy go dla gminy."
    />,
  );

  return screen.getByRole("region", { name: /^Raport z\szebranych wyników$/ });
};

describe("<EditorLandingReport />", () => {
  describe("given an example quiz and who the report is for", () => {
    it("says that the report is made on request, for whom, that it is free and can be asked for later", () => {
      const section = renderSection();

      expect(within(section).getByText("Na życzenie")).toBeVisible();
      expect(
        within(section).getByText(/^Przygotujemy go dla gminy\./),
      ).toHaveTextContent(
        "Przygotujemy go dla gminy. Jest bezpłatny, a poprosić o niego można też po starcie quizu.",
      );
    });

    it("leads to the foundation's contact section in a new tab, and has no other control", () => {
      const section = renderSection();
      const link = within(section).getByRole("link", {
        name: "Napisz do nas (otwiera się w nowej karcie)",
      });

      expect(link).toHaveAttribute("href", PATHS.generacjaInnowacjaContact);
      expect(link).toHaveAttribute("target", "_blank");
      expect(within(section).getAllByRole("link")).toHaveLength(1);
      expect(within(section).queryAllByRole("button")).toHaveLength(0);
    });

    it("shows a sheet of the report beside it", () => {
      expect(
        within(renderSection()).getByRole("figure", {
          name: "Przykładowy raport",
        }),
      ).toBeVisible();
    });
  });
});
