import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { QuestionCardTabLabel } from "./QuestionCardTabLabel";

describe("<QuestionCardTabLabel />", () => {
  describe("given an icon and a name", () => {
    it("shows the name after a decorative icon that a phone hides", () => {
      const { container } = renderWithI18n(
        <QuestionCardTabLabel icon="/icon.svg" label="Odpowiedzi" />,
      );

      const icon = container.querySelector("span");

      expect(screen.getByText("Odpowiedzi")).toBeVisible();
      expect(icon).toHaveAttribute("aria-hidden", "true");
      expect(icon).toHaveClass("hidden", "md:block");
      expect(icon?.getAttribute("style")).toContain("/icon.svg");
    });
  });
});
