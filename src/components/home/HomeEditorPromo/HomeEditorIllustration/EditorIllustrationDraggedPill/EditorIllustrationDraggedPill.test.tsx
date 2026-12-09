import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EditorIllustrationDraggedPill } from "./EditorIllustrationDraggedPill";

const CYCLIST = { id: "cyclist", name: "Rowerzysta", color: "#27b899" };
const TRAVEL = { left: 24, top: 24, x: 204, y: 30 };

const getPlace = () => screen.getByTestId("editor-illustration-dragged-pill");

describe("<EditorIllustrationDraggedPill />", () => {
  describe("given it has just been lifted", () => {
    it("stands over its place in the pool, drawn as the editor's dragged pill", () => {
      render(
        <EditorIllustrationDraggedPill
          orientation={CYCLIST}
          travel={TRAVEL}
          isTravelled={false}
        />,
      );

      expect(getPlace()).toHaveStyle({ left: "24px", top: "24px" });
      expect(getPlace().style.transform).toBe("");
      expect(screen.getByTestId("orientation-pill")).toHaveAttribute(
        "data-variant",
        "dragged",
      );
    });
  });

  describe("given it has travelled", () => {
    it("is moved over the first answer by a transform that is eased", () => {
      render(
        <EditorIllustrationDraggedPill
          orientation={CYCLIST}
          travel={TRAVEL}
          isTravelled
        />,
      );

      expect(getPlace().style.transform).toBe("translate(204px, 30px)");
      expect(getPlace()).toHaveClass("transition-transform", "absolute");
    });
  });
});
