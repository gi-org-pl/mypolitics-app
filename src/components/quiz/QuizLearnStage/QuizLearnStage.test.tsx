import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { QuizLearnStage } from "./QuizLearnStage";

describe("<QuizLearnStage />", () => {
  describe("given a label and a drawing", () => {
    it("is one image with that description, holding the drawing", () => {
      render(
        <QuizLearnStage label="Mapa poglądów">
          <span>rysunek</span>
        </QuizLearnStage>,
      );

      expect(
        screen.getByRole("img", { name: "Mapa poglądów" }),
      ).toHaveTextContent("rysunek");
    });
  });

  describe("given a drawing made of a component with a button", () => {
    it("keeps the button out of reach, and the image itself in the page", () => {
      render(
        <QuizLearnStage label="Mapa poglądów">
          <button type="button">Szczegóły</button>
        </QuizLearnStage>,
      );
      const stage = screen.getByRole("img", { name: "Mapa poglądów" });

      expect(stage.closest("[inert]")).toBeNull();
      expect(screen.getByText("Szczegóły").closest("[inert]")).toBe(
        stage.firstElementChild,
      );
    });
  });
});
