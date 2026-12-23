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
            type: "ideology",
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

  describe("given an orientation with an avatar", () => {
    it("draws the avatar in place of the image", () => {
      render(
        <AxisGroupMarker
          orientation={{
            avatar: { kind: "emoji", emoji: "🗽" },
            imageUrl: "https://example.org/a.svg",
            color: "#00d492",
            type: "ideology",
          }}
          position={42}
        />,
      );

      expect(getMarker()).toHaveTextContent("🗽");
      expect(getMarker().querySelector("img")).toBeNull();
    });
  });

  describe("given a friend", () => {
    it("draws the person glyph on their tint, not their image", () => {
      render(
        <AxisGroupMarker
          orientation={{
            imageUrl: "https://example.org/person.svg",
            color: "#38bdf8",
            type: "person",
          }}
          position={42}
        />,
      );

      expect(getMarker()).toHaveStyle({
        "--axis-position": "42%",
        "--axis-color": "#38bdf8",
      });
      expect(getMarker()).toHaveClass("bg-(--axis-color)");
      expect(getMarker().querySelector("img")).toBeNull();
    });
  });

  describe("given no colour and no image", () => {
    it("draws the grey disc of a bar", () => {
      render(<AxisGroupMarker orientation={{ type: "party" }} position={0} />);

      expect(getMarker()).toHaveClass("bg-gi-dark-gray");
      expect(getMarker()).toBeEmptyDOMElement();
    });
  });
});
