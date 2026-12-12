import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { IconTiles } from "./IconTiles";

describe("<IconTiles />", () => {
  describe("given icons", () => {
    it("shows a tile per icon of the set, named in the reader's language, the chosen and the used marked", () => {
      renderWithI18n(
        <IconTiles
          icons={["fa-dove", "fa-leaf", "not-an-icon"]}
          value="fa-leaf"
          usedIcons={["fa-dove"]}
          onChoose={vi.fn()}
        />,
      );

      expect(
        screen
          .getAllByRole("button")
          .map((tile) => tile.getAttribute("aria-label")),
      ).toEqual(["gołąb (ma ją inna orientacja)", "liść"]);
      expect(screen.getByRole("button", { name: "liść" })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
    });
  });

  describe("when a tile is pressed", () => {
    it("passes its icon on", () => {
      const onChoose = vi.fn();

      renderWithI18n(
        <IconTiles icons={["fa-dove"]} usedIcons={[]} onChoose={onChoose} />,
      );
      fireEvent.click(screen.getByRole("button", { name: "gołąb" }));

      expect(onChoose).toHaveBeenCalledWith("fa-dove");
    });
  });
});
