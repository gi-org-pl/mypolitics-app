import { RadioGroup } from "@gi-org-pl/athena";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { OrientationDrawnLook } from "@/types/editor";

import { AvatarStyleTile } from "./AvatarStyleTile";

const SILHOUETTE: OrientationDrawnLook = {
  avatar: {
    kind: "drawing",
    config: { style: "04", symbol: "coin", preset: "m", ...AVATAR_PRESETS.m },
  },
};

const renderTile = (isChosen: boolean, look = SILHOUETTE) =>
  render(
    <RadioGroup value="01">
      <AvatarStyleTile
        value="04"
        label="Sylwetka"
        look={look}
        color="#4c75b2"
        isChosen={isChosen}
      />
    </RadioGroup>,
  );
const getTile = () =>
  screen.getByRole("radio", { name: "Sylwetka" }).closest("label");

describe("<AvatarStyleTile />", () => {
  describe("given a choice", () => {
    it("is the label of a hidden radio of that choice, with the orientation drawn in it at 48 px", () => {
      renderTile(false);

      expect(screen.getByRole("radio", { name: "Sylwetka" })).toHaveClass(
        "sr-only",
      );
      expect(screen.getByRole("radio").getAttribute("value")).toBe("04");
      expect(
        screen.getByTestId("orientation-avatar").parentElement,
      ).toHaveClass("size-12");
      expect(screen.getByTestId("avatar-renderer")).toBeInTheDocument();
    });
  });

  describe("given a choice drawn as an image", () => {
    it("draws the image on the disc of the orientation's colour", () => {
      renderTile(false, { imageUrl: "data:image/svg+xml,%3Csvg/%3E" });

      expect(
        screen.getByTestId("orientation-avatar").querySelector("img"),
      ).toHaveAttribute("src", "data:image/svg+xml,%3Csvg/%3E");
    });
  });

  describe("given it is chosen", () => {
    it("is grey with a dark edge", () => {
      renderTile(true);

      expect(getTile()).toHaveClass(
        "border-2",
        "border-gi-primary",
        "bg-gi-ash",
      );
    });
  });

  describe("given it is not chosen", () => {
    it("is white with a light edge", () => {
      renderTile(false);

      expect(getTile()).toHaveClass("border", "border-gi-dark-ash", "bg-white");
    });
  });
});
