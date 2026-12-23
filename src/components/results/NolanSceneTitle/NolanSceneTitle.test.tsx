import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { NolanSceneTitle } from "./NolanSceneTitle";

describe("<NolanSceneTitle />", () => {
  describe("given a quadrant", () => {
    it("names it in its colour, as the head of the card", () => {
      render(
        <NolanSceneTitle
          name="Metropolia"
          shortName="Metropolia"
          look="extreme"
          color="#2f80ed"
        />,
      );

      expect(screen.getAllByText("Metropolia")[0]).toBeInTheDocument();
    });
  });

  describe("given the middle of the map", () => {
    it("names it as plain text", () => {
      render(<NolanSceneTitle name="Środek" shortName="Środek" look="plain" />);

      expect(screen.getByText("Środek")).toHaveClass("bg-white");
    });
  });

  describe("given a place without a name", () => {
    it("keeps its room empty", () => {
      render(<NolanSceneTitle name="" shortName="" look="plain" />);

      expect(screen.getByTestId("nolan-scene-title")).toHaveClass("h-8");
      expect(screen.getByTestId("nolan-scene-title")).toBeEmptyDOMElement();
    });
  });
});
