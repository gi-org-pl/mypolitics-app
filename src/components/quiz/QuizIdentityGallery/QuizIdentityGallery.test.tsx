import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { QuizIdentityGallery } from "./QuizIdentityGallery";

const COLORS: string[] = [];

describe("<QuizIdentityGallery />", () => {
  describe("given the identity quiz", () => {
    it("shows the heading and a figure for each of its identities, in a region of its own", () => {
      const count = identityQuiz.orientations.filter(
        ({ type, isHidden }) => type === "identity" && !isHidden,
      ).length;

      renderWithI18n(
        <QuizIdentityGallery
          survey={identityQuiz}
          slug="mypolitics"
          colors={COLORS}
        />,
      );

      expect(
        screen.getByRole("heading", { level: 2, name: "Kim możesz być" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("region", { name: "Tożsamości quizu" }),
      ).toHaveAttribute("tabindex", "0");
      expect(screen.getAllByRole("figure")).toHaveLength(count);
      expect(count).toBe(15);
    });
  });

  describe("given the row of the gallery", () => {
    it("lines its first figure up with the page column by the row's width, not the viewport's", () => {
      renderWithI18n(
        <QuizIdentityGallery
          survey={identityQuiz}
          slug="mypolitics"
          colors={COLORS}
        />,
      );

      const row = screen.getByRole("region", { name: "Tożsamości quizu" });
      const list = row.querySelector("ul");

      expect(row).toHaveClass("@container");
      expect(list?.className).toContain("100cqw");
      expect(list?.className).not.toContain("100vw");
    });
  });

  describe("given a quiz without identities", () => {
    it("shows no section", () => {
      const { container } = renderWithI18n(
        <QuizIdentityGallery
          survey={createSurvey({
            orientations: [createOrientation("p", "Pragmatyzm")],
          })}
          slug="filozoficzny"
          colors={COLORS}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
