import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PortraitLayer } from "./PortraitLayer";

describe("<PortraitLayer />", () => {
  describe("given a mark whose turn it is", () => {
    it("shows it", () => {
      render(<PortraitLayer isShown>Znak</PortraitLayer>);

      expect(screen.getByText("Znak")).not.toHaveClass("opacity-0");
    });
  });

  describe("given the other one", () => {
    it("keeps it, unseen", () => {
      render(<PortraitLayer isShown={false}>Znak</PortraitLayer>);

      expect(screen.getByText("Znak")).toHaveClass("opacity-0");
    });
  });
});
