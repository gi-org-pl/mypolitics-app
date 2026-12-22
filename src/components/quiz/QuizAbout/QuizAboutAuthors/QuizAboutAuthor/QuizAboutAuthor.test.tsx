import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizAboutAuthor } from "./QuizAboutAuthor";

describe("<QuizAboutAuthor />", () => {
  describe("given an author with a picture and a line", () => {
    it("shows both with the name", () => {
      const { container } = renderWithI18n(
        <QuizAboutAuthor
          author={{
            id: "gi",
            name: "Fundacja Generacja Innowacja",
            imageUrl: "/gi.svg",
            description: "Twórcy myPolitics",
          }}
        />,
      );

      expect(container.querySelector("img")).toHaveAttribute("src", "/gi.svg");
      expect(
        screen.getByText("Fundacja Generacja Innowacja"),
      ).toBeInTheDocument();
      expect(screen.getByText("Twórcy myPolitics")).toBeInTheDocument();
      expect(screen.queryByText("GI")).not.toBeInTheDocument();
    });
  });

  describe("given an author with a name alone", () => {
    it("shows its initials in place of the picture, hidden from readers", () => {
      const { container } = renderWithI18n(
        <QuizAboutAuthor author={{ id: "test", name: "Autor testowy" }} />,
      );

      expect(container.querySelector("img")).toBeNull();
      expect(screen.getByText("AT")).toHaveAttribute("aria-hidden", "true");
    });
  });
});
