import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { PartnersList } from "./PartnersList";
import type { PartnerSection } from "./PartnersList.types";

const toPartners = (prefix: string, count: number) =>
  Array.from({ length: count }, (_, index) => ({
    title: `${prefix} ${index + 1}`,
    logoUrl: `/${prefix}-${index + 1}.png`,
  }));

const PARTNERS: PartnerSection = {
  title: { id: "Współpracowaliśmy z" },
  visibleCount: { phone: 6, desktop: 6 },
  partners: toPartners("Partner", 9),
};

const MEDIA: PartnerSection = {
  title: { id: "Pisali i mówili o nas" },
  visibleCount: { phone: 9, desktop: 18 },
  partners: toPartners("Medium", 24),
};

const getLogoCount = (name: string) =>
  within(screen.getByRole("list", { name })).getAllByRole("img").length;

describe("<PartnersList />", () => {
  describe("given the two groups", () => {
    it("is a section named by its heading", () => {
      renderWithI18n(<PartnersList sections={[PARTNERS, MEDIA]} />);

      expect(
        screen.getByRole("region", { name: "Partnerzy i media" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 2, name: "Partnerzy i media" }),
      ).toBeInTheDocument();
    });

    it("shows both groups under their headings, in order, with their first logos", () => {
      renderWithI18n(<PartnersList sections={[PARTNERS, MEDIA]} />);

      expect(
        screen
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual(["Współpracowaliśmy z", "Pisali i mówili o nas"]);
      expect(getLogoCount("Współpracowaliśmy z")).toBe(6);
      expect(getLogoCount("Pisali i mówili o nas")).toBe(18);
    });

    it("has one button for the whole wall, with the number of all organisations", () => {
      renderWithI18n(<PartnersList sections={[PARTNERS, MEDIA]} />);

      const button = screen.getByRole("button", {
        name: "Pokaż wszystkie (33)",
      });
      const [partners, media] = screen.getAllByRole("list");

      expect(screen.getAllByRole("button")).toHaveLength(1);
      expect(button).toHaveAttribute(
        "aria-controls",
        `${partners.id} ${media.id}`,
      );
    });

    describe("when the button is pressed", () => {
      it("opens both groups and reads Zwiń", () => {
        renderWithI18n(<PartnersList sections={[PARTNERS, MEDIA]} />);

        fireEvent.click(
          screen.getByRole("button", { name: "Pokaż wszystkie (33)" }),
        );

        expect(getLogoCount("Współpracowaliśmy z")).toBe(9);
        expect(getLogoCount("Pisali i mówili o nas")).toBe(24);
        expect(screen.getByRole("button", { name: "Zwiń" })).toHaveAttribute(
          "aria-expanded",
          "true",
        );
      });

      describe("and pressed again", () => {
        it("collapses both groups", () => {
          renderWithI18n(<PartnersList sections={[PARTNERS, MEDIA]} />);

          fireEvent.click(
            screen.getByRole("button", { name: "Pokaż wszystkie (33)" }),
          );
          fireEvent.click(screen.getByRole("button", { name: "Zwiń" }));

          expect(getLogoCount("Współpracowaliśmy z")).toBe(6);
          expect(getLogoCount("Pisali i mówili o nas")).toBe(18);
        });
      });
    });
  });

  describe("given groups that show every logo", () => {
    it("has no button", () => {
      renderWithI18n(
        <PartnersList
          sections={[{ ...PARTNERS, partners: toPartners("Partner", 3) }]}
        />,
      );

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given no groups", () => {
    it("renders nothing", () => {
      const { container } = renderWithI18n(<PartnersList sections={[]} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
