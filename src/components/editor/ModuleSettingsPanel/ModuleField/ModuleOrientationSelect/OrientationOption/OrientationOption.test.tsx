import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { OrientationOption } from "./OrientationOption";

describe("<OrientationOption />", () => {
  describe("given an orientation", () => {
    it("shows its avatar and its name", () => {
      render(
        <OrientationOption
          orientation={{ id: "a", name: "Zieleń w mieście", color: "#3E9B5B" }}
        />,
      );

      expect(screen.getByTestId("orientation-avatar")).toBeTruthy();
      expect(screen.getByText("Zieleń w mieście")).toBeTruthy();
    });
  });

  describe("given a name over several lines", () => {
    it("shows it in one line", () => {
      render(
        <OrientationOption
          orientation={{ id: "a", name: "Zieleń\nw mieście" }}
        />,
      );

      expect(screen.getByText("Zieleń w mieście")).toBeTruthy();
    });
  });
});
