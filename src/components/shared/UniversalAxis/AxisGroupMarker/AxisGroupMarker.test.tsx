import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AxisGroupMarker } from "./AxisGroupMarker";

const getMarker = () => screen.getByTestId("universal-axis-group-marker");

describe("<AxisGroupMarker />", () => {
  describe("given a person with an image and a colour", () => {
    it("draws the image on the colour, at its place on the bar", () => {
      render(
        <AxisGroupMarker
          orientation={{
            imageUrl: "https://example.org/a.svg",
            color: "#00d492",
          }}
          position={42}
        />,
      );

      expect(getMarker()).toHaveStyle({
        "--axis-position": "42%",
        "--axis-color": "#00d492",
      });
      expect(getMarker().querySelector("img")).toHaveAttribute("alt", "");
    });
  });

  describe("given no colour and no image", () => {
    it("draws the grey disc of a bar", () => {
      render(<AxisGroupMarker orientation={{}} position={0} />);

      expect(getMarker()).toHaveClass("bg-gi-dark-gray");
      expect(getMarker()).toBeEmptyDOMElement();
    });
  });
});
