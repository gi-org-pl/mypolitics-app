import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { IconTile } from "./IconTile";
import type { IconTileProps } from "./IconTile.types";

const renderTile = (props: Partial<IconTileProps> = {}) => {
  const onChoose = vi.fn();

  renderWithI18n(
    <IconTile
      icon="fa-dove"
      label="gołąb"
      color="#4c75b2"
      isChosen={false}
      isUsed={false}
      onChoose={onChoose}
      {...props}
    />,
  );

  return onChoose;
};
const getTile = () => screen.getByRole("button");

describe("<IconTile />", () => {
  describe("given an icon", () => {
    it("is a button named by the icon, drawn as takers see it on the orientation's colour", () => {
      renderTile();

      expect(getTile()).toHaveAccessibleName("gołąb");
      expect(getTile()).toHaveAttribute("aria-pressed", "false");
      expect(getTile().querySelector("img")).toHaveAttribute("alt", "");
      expect(getTile().querySelector("img")).toHaveAttribute(
        "src",
        toOrientationIconUrl("fa-dove", "#4c75b2"),
      );
      expect(getTile()).toHaveClass("border-transparent");
    });
  });

  describe("given it is chosen", () => {
    it("is pressed, with a dark ring, and not faded", () => {
      renderTile({ isChosen: true, isUsed: true });

      expect(getTile()).toHaveAttribute("aria-pressed", "true");
      expect(getTile()).toHaveClass("border-2", "border-gi-primary");
      expect(getTile()).not.toHaveClass("opacity-40");
    });
  });

  describe("given another orientation has it", () => {
    it("is faded and says so", () => {
      renderTile({ isUsed: true });

      expect(getTile()).toHaveAccessibleName("gołąb (ma ją inna orientacja)");
      expect(getTile()).toHaveClass("opacity-40");
    });
  });

  describe("when pressed", () => {
    it("passes the icon on", () => {
      const onChoose = renderTile();

      fireEvent.click(getTile());

      expect(onChoose).toHaveBeenCalledWith("fa-dove");
    });
  });
});
