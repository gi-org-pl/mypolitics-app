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
});
