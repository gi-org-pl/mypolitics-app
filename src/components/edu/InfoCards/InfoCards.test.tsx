import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { InfoCards } from "./InfoCards";
import type { InfoCardsItem } from "./InfoCards.types";

const ITEMS: InfoCardsItem[] = [
  {
    id: "lesson",
    icon: "recipients",
    heading: createMessage("Na lekcji WOS"),
    text: createMessage("Quiz na telefonach i omówienie wyników."),
  },
  {
    id: "council",
    icon: "purpose",
    heading: createMessage("W samorządzie uczniowskim"),
    text: createMessage("Debata albo dzień tematyczny."),
  },
];

describe("<InfoCards />", () => {
  describe("given a heading and two points", () => {
    it("is a section named by its heading, with a card per point in order", () => {
      renderWithI18n(<InfoCards heading="Zastosowania" items={ITEMS} />);

      const section = screen.getByRole("region", { name: "Zastosowania" });

      expect(
        within(section)
          .getAllByRole("heading", { level: 3 })
          .map((heading) => heading.textContent),
      ).toEqual(["Na lekcji WOS", "W samorządzie uczniowskim"]);
    });
  });

  describe("by default", () => {
    it("is a band of its own with three columns from the wide breakpoint", () => {
      renderWithI18n(<InfoCards heading="Zastosowania" items={ITEMS} />);

      expect(screen.getByRole("region")).toHaveClass("bg-white");
      expect(screen.getByRole("list")).toHaveClass("lg:grid-cols-3");
    });
  });

  describe("given two columns and no band", () => {
    it("keeps two columns and takes the page's column", () => {
      renderWithI18n(
        <InfoCards heading="Dla kogo" items={ITEMS} columns={2} isBare />,
      );

      expect(screen.getByRole("region")).not.toHaveClass("bg-white");
      expect(screen.getByRole("list")).not.toHaveClass("lg:grid-cols-3");
    });
  });
});
