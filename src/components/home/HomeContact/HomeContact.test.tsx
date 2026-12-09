import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PATHS } from "@/constants/paths";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomeContact } from "./HomeContact";

const QUESTION = "Masz pytanie albo pomysł na współpracę?";

describe("<HomeContact />", () => {
  describe("given the home page", () => {
    it("is a section named by its question", () => {
      renderWithI18n(<HomeContact />);

      expect(
        screen.getByRole("region", { name: QUESTION }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 2, name: QUESTION }),
      ).toBeInTheDocument();
    });

    it("links to the foundation's contact section in a new tab", () => {
      renderWithI18n(<HomeContact />);

      const link = screen.getByRole("link", {
        name: "Napisz do nas (otwiera się w nowej karcie)",
      });

      expect(link).toHaveAttribute("href", "https://gi.org.pl/#kontakt");
      expect(link).toHaveAttribute("href", PATHS.generacjaInnowacjaContact);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveTextContent("Napisz do nas");
    });

    it("puts the button under the question, as wide as the box, on a phone", () => {
      renderWithI18n(<HomeContact />);

      expect(screen.getByRole("region")).toHaveClass("flex-col", "md:flex-row");
      expect(screen.getByRole("link")).toHaveClass("w-full", "md:w-auto");
    });
  });

  describe("given a question of its own", () => {
    it("is named by that question instead", () => {
      renderWithI18n(
        <HomeContact heading="Chcesz stworzyć quiz ze swoją klasą?" />,
      );

      expect(
        screen.getByRole("region", {
          name: "Chcesz stworzyć quiz ze swoją klasą?",
        }),
      ).toBeInTheDocument();
    });
  });
});
