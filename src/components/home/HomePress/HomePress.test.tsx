import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { HomePressEntry } from "@/types/home";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { HomePress } from "./HomePress";

const toEntry = (outlet: string, isHighlighted?: boolean): HomePressEntry => ({
  outlet,
  logoUrl: `/${outlet}.png`,
  headline: `Headline of ${outlet}`,
  date: "2025-05-01",
  url: `https://${outlet}.example/article`,
  kind: "article",
  isHighlighted,
});

const HIGHLIGHTED = ["a", "b", "c", "d"].map((outlet) => toEntry(outlet, true));
const OTHERS = ["e", "f"].map((outlet) => toEntry(outlet));
const ENTRIES = [...OTHERS, ...HIGHLIGHTED];

const getList = () =>
  within(screen.getByRole("region", { name: "Piszą o nas" })).getByRole("list");

const getItems = () => within(getList()).getAllByRole("listitem");

const getHrefs = () =>
  getItems().map((item) => within(item).getByRole("link").getAttribute("href"));

const isAnyHiddenOnPhone = () =>
  getItems().some((item) => item.classList.contains("max-md:hidden"));

describe("<HomePress />", () => {
  describe("given highlighted and other publications", () => {
    it("is a section named by its heading", () => {
      renderWithI18n(<HomePress entries={ENTRIES} />);

      expect(
        screen.getByRole("heading", { level: 2, name: "Piszą o nas" }),
      ).toBeInTheDocument();
    });

    it("shows the highlighted ones as cards, three columns on a laptop", () => {
      renderWithI18n(<HomePress entries={ENTRIES} />);

      expect(getList()).toHaveClass("lg:grid-cols-3");
      expect(getHrefs()).toEqual(HIGHLIGHTED.map((entry) => entry.url));
    });

    it("hides the highlighted ones past the third on a phone", () => {
      renderWithI18n(<HomePress entries={ENTRIES} />);

      expect(
        getItems().map((item) => item.classList.contains("max-md:hidden")),
      ).toEqual([false, false, false, true]);
    });

    it("lets the button control the list of cards", () => {
      renderWithI18n(<HomePress entries={ENTRIES} />);

      expect(
        screen.getByRole("button", { name: "Wszystkie publikacje" }),
      ).toHaveAttribute("aria-controls", getList().id);
    });

    describe("when all publications are opened", () => {
      it("adds the others after the highlighted ones, on a phone too", () => {
        renderWithI18n(<HomePress entries={ENTRIES} />);

        fireEvent.click(
          screen.getByRole("button", { name: "Wszystkie publikacje" }),
        );

        expect(getHrefs()).toEqual(
          [...HIGHLIGHTED, ...OTHERS].map((entry) => entry.url),
        );
        expect(isAnyHiddenOnPhone()).toBe(false);
        expect(screen.getByRole("button", { name: "Zwiń" })).toHaveAttribute(
          "aria-expanded",
          "true",
        );
      });

      describe("and collapsed again", () => {
        it("shows only the highlighted ones", () => {
          renderWithI18n(<HomePress entries={ENTRIES} />);

          fireEvent.click(
            screen.getByRole("button", { name: "Wszystkie publikacje" }),
          );
          fireEvent.click(screen.getByRole("button", { name: "Zwiń" }));

          expect(getHrefs()).toEqual(HIGHLIGHTED.map((entry) => entry.url));
        });
      });
    });
  });

  describe("given only highlighted publications", () => {
    it("shows them all, on a phone too, with nothing to open", () => {
      renderWithI18n(<HomePress entries={HIGHLIGHTED} />);

      expect(getHrefs()).toHaveLength(4);
      expect(isAnyHiddenOnPhone()).toBe(false);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("given no publications", () => {
    it("renders nothing", () => {
      const { container } = renderWithI18n(<HomePress entries={[]} />);

      expect(container).toBeEmptyDOMElement();
    });
  });
});
