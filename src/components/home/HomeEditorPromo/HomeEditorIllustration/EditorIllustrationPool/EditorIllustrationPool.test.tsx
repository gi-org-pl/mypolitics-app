import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { EditorIllustrationPool } from "./EditorIllustrationPool";

const ORIENTATIONS = {
  first: { id: "cyclist", name: "Rowerzysta", color: "#27b899" },
  second: { id: "driver", name: "Kierowca", color: "#945ba4" },
};

const getVariants = () =>
  screen
    .getAllByTestId("orientation-pill")
    .map((pill) => [pill.textContent, pill.dataset.variant]);

describe("<EditorIllustrationPool />", () => {
  describe("given both pills are down", () => {
    it("draws both as pool pills, in order", () => {
      render(
        <EditorIllustrationPool
          orientations={ORIENTATIONS}
          isFirstLifted={false}
          firstRef={createRef()}
        />,
      );

      expect(getVariants()).toEqual([
        ["Rowerzysta", "pool"],
        ["Kierowca", "pool"],
      ]);
    });
  });

  describe("given the first pill is in the air", () => {
    it("leaves its trace in its place", () => {
      render(
        <EditorIllustrationPool
          orientations={ORIENTATIONS}
          isFirstLifted
          firstRef={createRef()}
        />,
      );

      expect(getVariants()).toEqual([
        ["Rowerzysta", "trace"],
        ["Kierowca", "pool"],
      ]);
    });
  });

  describe("when it is drawn", () => {
    it("hands out the place of the first pill", () => {
      const firstRef = createRef<HTMLDivElement>();

      render(
        <EditorIllustrationPool
          orientations={ORIENTATIONS}
          isFirstLifted={false}
          firstRef={firstRef}
        />,
      );

      expect(firstRef.current).toHaveTextContent("Rowerzysta");
      expect(firstRef.current).not.toHaveTextContent("Kierowca");
    });
  });
});
