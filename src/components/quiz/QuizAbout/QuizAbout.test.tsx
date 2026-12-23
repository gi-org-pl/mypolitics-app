import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuizAbout } from "./QuizAbout";

const DESCRIPTION = "Wkrocz do świata Witkacego! Sprawdź, co o nim wiesz.";
const AUTHORS = [
  { id: "gi", name: "Fundacja Generacja Innowacja" },
  { id: "test", name: "Autor testowy" },
];

describe("<QuizAbout />", () => {
  describe("given a quiz with a description and authors", () => {
    it("says what the quiz is, then who made it, in a named region without a heading", () => {
      renderWithI18n(
        <QuizAbout
          survey={{
            name: "Witkacy",
            description: DESCRIPTION,
            authors: AUTHORS,
          }}
        />,
      );

      const about = within(screen.getByRole("region", { name: "O quizie" }));
      const text = about.getByText(/Wkrocz do świata Witkacego! Sprawdź/);
      const list = about.getByRole("list", { name: "Kto stworzył ten quiz" });

      expect(about.queryByRole("heading")).not.toBeInTheDocument();
      expect(within(list).getAllByRole("listitem")).toHaveLength(2);
      expect(text.compareDocumentPosition(list)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });
  });

  describe("given a quiz with a description alone", () => {
    it("shows no list of authors", () => {
      renderWithI18n(
        <QuizAbout
          survey={{ name: "Witkacy", description: DESCRIPTION, authors: [] }}
        />,
      );

      expect(screen.getByRole("region", { name: "O quizie" })).toBeVisible();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz with authors alone", () => {
    it("shows them alone", () => {
      renderWithI18n(
        <QuizAbout survey={{ name: "Witkacy", authors: AUTHORS }} />,
      );

      expect(screen.getAllByRole("listitem")).toHaveLength(2);
      expect(screen.queryByRole("paragraph")).not.toBeInTheDocument();
    });
  });

  describe("given a quiz with nothing to say about it", () => {
    it("shows nothing", () => {
      const { container } = renderWithI18n(
        <QuizAbout survey={{ name: "Witkacy" }} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
