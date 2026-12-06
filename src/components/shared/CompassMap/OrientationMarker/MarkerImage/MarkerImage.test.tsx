import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { MarkerImage } from "./MarkerImage";

const getImage = () => screen.getByTestId("nolan-chart-comparison-image");

describe("<MarkerImage />", () => {
  describe("given a friend", () => {
    it("draws the person glyph on their tint, with no picture", () => {
      render(
        <MarkerImage orientation={{ type: "person", color: "#2ec4b6" }} />,
      );

      expect(getImage().style.getPropertyValue("--nolan-color")).toBe(
        "#2ec4b6",
      );
      expect(getImage().querySelector("img")).toBeNull();
      expect(getImage().querySelector("span")).not.toBeNull();
    });
  });

  describe("given an orientation with an avatar", () => {
    it("draws the avatar in place of its image", () => {
      render(
        <MarkerImage
          orientation={{
            type: "ideology",
            color: "#c0392b",
            imageUrl: "https://example.com/liberal.png",
            avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
          }}
        />,
      );

      expect(getImage()).toHaveClass("size-6", "rounded-full");
      expect(getImage().querySelector("img[src*=liberal]")).toBeNull();
      expect(screen.getByTestId("avatar-renderer")).toBeTruthy();
    });
  });

  describe("given an orientation with an image", () => {
    it("draws its image on its colour", () => {
      render(
        <MarkerImage
          orientation={{
            type: "ideology",
            color: "#c0392b",
            imageUrl: "https://example.com/liberal.png",
          }}
        />,
      );

      expect(getImage().style.getPropertyValue("--nolan-color")).toBe(
        "#c0392b",
      );
    });
  });

  describe("given an orientation without an image", () => {
    it("draws the plain disc in its colour", () => {
      render(
        <MarkerImage orientation={{ type: "ideology", color: "#c0392b" }} />,
      );

      expect(getImage().tagName).toBe("DIV");
      expect(getImage()).toBeEmptyDOMElement();
    });
  });

  describe("given no colour", () => {
    it("draws the grey disc of a bar", () => {
      render(<MarkerImage orientation={{ type: "ideology" }} />);

      expect(getImage().className).toContain("bg-gi-dark-gray");
    });
  });
});
