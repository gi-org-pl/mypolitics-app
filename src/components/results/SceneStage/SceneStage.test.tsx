import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderScene } from "@/utils/vitest/module-scene/renderScene";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SceneStage } from "./SceneStage";

const STAGE = (
  <SceneStage toy={<p>Zabawka</p>} controls={<p>Przyciski</p>} line="Zdanie." />
);

describe("<SceneStage />", () => {
  describe("given a module, its controls and a sentence", () => {
    it("puts the module on the stage and says the sentence aloud when it changes", () => {
      renderWithI18n(STAGE);

      expect(screen.getByTestId("scene-stage")).toHaveTextContent("Zabawka");
      expect(screen.getByText("Przyciski")).toBeVisible();
      expect(screen.getByRole("status")).toHaveTextContent("Zdanie.");
      expect(screen.queryByRole("figure")).not.toBeInTheDocument();
    });
  });

  describe("given the words of the quiz's author", () => {
    it("lets the author say them", () => {
      renderScene(STAGE, "Tak liczymy.");

      expect(screen.getByRole("figure")).toHaveTextContent("Tak liczymy.");
    });
  });
});
