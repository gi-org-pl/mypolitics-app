import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PARTY_ASSETS } from "@/utils/asset-library/libraryAssets.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartyTile } from "./PartyTile";
import type { PartyTileProps } from "./PartyTile.types";

const [KO] = PARTY_ASSETS;

const renderTile = (props: Partial<PartyTileProps> = {}) => {
  const onChoose = vi.fn();

  renderWithI18n(
    <PartyTile
      party={KO}
      isChosen={false}
      isUsed={false}
      onChoose={onChoose}
      {...props}
    />,
  );

  return onChoose;
};
const getTile = () => screen.getByRole("button");

describe("<PartyTile />", () => {
  describe("given a party", () => {
    it("is a button named by the party, its logo drawn as takers see it", () => {
      renderTile();

      expect(getTile()).toHaveAccessibleName("Koalicja Obywatelska");
      expect(getTile()).toHaveAttribute("title", "Koalicja Obywatelska");
      expect(getTile()).toHaveAttribute("aria-pressed", "false");
      expect(getTile().querySelector("img")).toHaveAttribute("src", KO.url);
      expect(getTile().querySelector("img")).toHaveAttribute("alt", "");
    });

    it("gives the party when clicked", () => {
      const onChoose = renderTile();

      fireEvent.click(getTile());

      expect(onChoose).toHaveBeenCalledWith(KO);
    });
  });

  describe("given the chosen party", () => {
    it("is pressed, with the dark ring", () => {
      renderTile({ isChosen: true });

      expect(getTile()).toHaveAttribute("aria-pressed", "true");
      expect(getTile()).toHaveClass("border-gi-primary");
    });
  });

  describe("given a party another orientation has", () => {
    it("is faded and says so", () => {
      renderTile({ isUsed: true });

      expect(getTile()).toHaveAccessibleName(
        "Koalicja Obywatelska (ma ją inna orientacja)",
      );
      expect(getTile()).toHaveClass("opacity-40");
    });

    it("is not faded when it is the chosen one", () => {
      renderTile({ isUsed: true, isChosen: true });

      expect(getTile()).not.toHaveClass("opacity-40");
    });
  });
});
