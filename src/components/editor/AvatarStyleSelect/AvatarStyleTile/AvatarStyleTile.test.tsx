import { RadioGroup } from "@gi-org-pl/athena";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { AvatarStyleTile } from "./AvatarStyleTile";

const PODATKI: AvatarConfig = {
  style: "05",
  symbol: "coin",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const renderTile = (isChosen: boolean) =>
  render(
    <RadioGroup value="05">
      <AvatarStyleTile
        style="04"
        label="Sylwetka"
        config={PODATKI}
        color="#4c75b2"
        isChosen={isChosen}
      />
    </RadioGroup>,
  );
const getTile = () =>
  screen.getByRole("radio", { name: "Sylwetka" }).closest("label");

describe("<AvatarStyleTile />", () => {
  describe("given a style", () => {
    it("is the label of a hidden radio of that style, with the avatar drawn in it at 48 px", () => {
      renderTile(false);

      expect(screen.getByRole("radio", { name: "Sylwetka" })).toHaveClass(
        "sr-only",
      );
      expect(screen.getByRole("radio").getAttribute("value")).toBe("04");
      expect(screen.getByTestId("avatar-renderer")).toHaveClass("size-12");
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
