import { screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorIllustrationAnswer } from "./EditorIllustrationAnswer";

const CYCLIST = { id: "cyclist", name: "Rowerzysta", color: "#27b899" };

describe("<EditorIllustrationAnswer />", () => {
  describe("given an empty answer", () => {
    it("shows its text above the editor's empty slot", () => {
      renderWithI18n(
        <EditorIllustrationAnswer
          label="Zgadzam się"
          orientations={[]}
          isDropTarget={false}
        />,
      );

      expect(screen.getByText("Zgadzam się")).toBeInTheDocument();
      expect(screen.getByTestId("orientation-slot")).not.toHaveAttribute(
        "data-drop-target",
      );
      expect(screen.queryByTestId("orientation-pill")).not.toBeInTheDocument();
    });
  });

  describe("given a pill held over it", () => {
    it("lights the slot as the place the pill lands", () => {
      renderWithI18n(
        <EditorIllustrationAnswer
          label="Zgadzam się"
          orientations={[]}
          isDropTarget
        />,
      );

      expect(screen.getByTestId("orientation-slot")).toHaveAttribute(
        "data-drop-target",
        "true",
      );
    });
  });

  describe("given a placed orientation", () => {
    it("holds it as a placed pill, and hands out the place of the slot", () => {
      const slotRef = createRef<HTMLDivElement>();

      renderWithI18n(
        <EditorIllustrationAnswer
          label="Zgadzam się"
          orientations={[CYCLIST]}
          isDropTarget={false}
          slotRef={slotRef}
        />,
      );

      expect(screen.getByTestId("orientation-pill")).toHaveAttribute(
        "data-variant",
        "target",
      );
      expect(slotRef.current).toContainElement(
        screen.getByTestId("orientation-slot"),
      );
    });
  });
});
