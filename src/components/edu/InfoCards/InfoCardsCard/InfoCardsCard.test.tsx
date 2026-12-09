import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { InfoCardsCard } from "./InfoCardsCard";

describe("<InfoCardsCard />", () => {
  describe("given a point", () => {
    it("shows its icon, its heading and its sentence", () => {
      const { container } = renderWithI18n(
        <ul>
          <InfoCardsCard
            item={{
              id: "lesson",
              icon: "recipients",
              heading: createMessage("Na lekcji WOS"),
              text: createMessage("Quiz na telefonach i omówienie wyników."),
            }}
          />
        </ul>,
      );

      expect(
        screen.getByRole("heading", { level: 3, name: "Na lekcji WOS" }),
      ).toBeInTheDocument();
      expect(
        screen.getByText("Quiz na telefonach i omówienie wyników."),
      ).toBeInTheDocument();
      expect(
        container.querySelector('[data-icon="recipients"]'),
      ).toBeInTheDocument();
    });
  });
});
