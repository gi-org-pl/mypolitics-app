import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import type { PartnerSection } from "../PartnersList.types";
import { PartnersSection } from "./PartnersSection";

const SECTION: PartnerSection = {
  title: { id: "Pisali i mówili o nas" },
  visibleCount: { phone: 3, desktop: 6 },
  partners: Array.from({ length: 9 }, (_, index) => ({
    title: `Medium ${index + 1}`,
    logoUrl: `/medium-${index + 1}.png`,
  })),
};

const renderSection = (isExpanded: boolean) =>
  renderWithI18n(
    <PartnersSection
      section={SECTION}
      listId="media"
      isExpanded={isExpanded}
    />,
  );

const getWall = () =>
  screen.getByRole("list", { name: "Pisali i mówili o nas" });

describe("<PartnersSection />", () => {
  describe("given a collapsed group", () => {
    it("names the wall by its small heading", () => {
      renderSection(false);

      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Pisali i mówili o nas",
        }),
      ).toBeInTheDocument();
      expect(getWall()).toHaveAttribute("id", "media");
    });

    it("lays the tiles out three in a row on a phone and six from the tablet up", () => {
      renderSection(false);

      expect(getWall()).toHaveClass("grid-cols-3", "md:grid-cols-6");
    });

    it("shows the desktop's count, hiding the ones past the phone's count on a phone", () => {
      renderSection(false);

      const tiles = within(getWall()).getAllByRole("listitem");

      expect(tiles).toHaveLength(6);
      expect(
        tiles.map((tile) => tile.classList.contains("max-md:hidden")),
      ).toEqual([false, false, false, true, true, true]);
    });
  });

  describe("given an open group", () => {
    it("shows every logo and closes the last row with empty cells", () => {
      const { container } = renderSection(true);

      expect(within(getWall()).getAllByRole("img")).toHaveLength(9);
      expect(
        container.querySelectorAll('li[aria-hidden="true"].max-md\\:hidden'),
      ).toHaveLength(3);
      expect(
        container.querySelectorAll('li[aria-hidden="true"].md\\:hidden'),
      ).toHaveLength(0);
    });
  });
});
