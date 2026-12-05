import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";

import { FOCUS_CLASS_NAME } from "@/constants/focus";

import { LegalSummaryItem } from "./LegalSummaryItem";

const renderItem = () =>
  render(
    <MemoryRouter>
      <ul>
        <LegalSummaryItem
          icon="rights"
          heading="Twoje prawa"
          text="Możesz żądać dostępu do danych."
          section="prawa-uzytkownika"
          sectionTitle="Prawa użytkownika"
        />
      </ul>
    </MemoryRouter>,
  );

describe("<LegalSummaryItem />", () => {
  describe("given a point of the summary", () => {
    it("shows its heading and its text", () => {
      renderItem();

      expect(
        screen.getByRole("heading", { level: 3, name: "Twoje prawa" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Możesz żądać dostępu do danych."),
      ).toBeInTheDocument();
    });

    it("links to the section it sums up, named by that section", () => {
      renderItem();

      expect(
        screen.getByRole("link", { name: "Prawa użytkownika" }),
      ).toHaveAttribute("href", "/#prawa-uzytkownika");
    });

    it("shows keyboard focus on the link as the shared outline", () => {
      renderItem();

      expect(screen.getByRole("link")).toHaveClass(
        ...FOCUS_CLASS_NAME.split(" "),
      );
    });

    it("draws its icon", () => {
      const { container } = renderItem();

      expect(container.querySelector('svg[data-icon="rights"]')).not.toBeNull();
    });
  });
});
