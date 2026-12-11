import { fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { PATHS } from "@/constants/paths";
import { createCatalogueQuiz } from "@/utils/vitest/createCatalogueQuiz";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorLandingHero } from "./EditorLandingHero";

const renderHero = (quizzes = [createCatalogueQuiz()]) => {
  const onStart = vi.fn();

  renderWithI18n(
    <MemoryRouter>
      <EditorLandingHero
        title="Quiz na Twoją lekcję"
        lead="Podajesz temat lekcji."
        text="Reszta zdania."
        quizzes={quizzes}
        slug="/tworz/nauczyciele"
        onStart={onStart}
      />
    </MemoryRouter>,
  );

  return { onStart };
};

const getStart = () => screen.getByRole("link", { name: "Stwórz quiz" });

describe("<EditorLandingHero />", () => {
  describe("when it is rendered", () => {
    it("names the page in its heading of the first level, with the paragraph's first sentence bold", () => {
      renderHero();

      expect(
        screen.getByRole("heading", { level: 1, name: "Quiz na Twoją lekcję" }),
      ).toBeInTheDocument();
      expect(screen.getByText("Podajesz temat lekcji.").tagName).toBe("STRONG");
      expect(screen.getByText(/Reszta zdania\./)).toBeInTheDocument();
    });

    it("offers the white start of a new quiz, a link to the editor's new quiz", () => {
      renderHero();

      expect(getStart()).toHaveAttribute("href", PATHS.editorNew);
    });

    it("lets the orientations of the examples peek from the bottom edge", () => {
      renderHero();

      expect(screen.getAllByTestId("orientation-avatar")).not.toHaveLength(0);
    });
  });

  describe("given no example quiz", () => {
    it("has no row of orientations", () => {
      renderHero([]);

      expect(
        screen.queryByTestId("orientation-avatar"),
      ).not.toBeInTheDocument();
    });
  });

  describe("when the start is pressed", () => {
    it("hands the press to the page", () => {
      const { onStart } = renderHero();

      fireEvent.click(getStart());

      expect(onStart).toHaveBeenCalledTimes(1);
    });
  });
});
