import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorTabLabel } from "./EditorTabLabel";

describe("<EditorTabLabel />", () => {
  describe("given things left on the tab", () => {
    it("shows the name and the count", () => {
      const { container } = renderWithI18n(
        <EditorTabLabel label="Pytania" count={2} />,
      );

      expect(container).toHaveTextContent("Pytania 22 do uzupełnienia");
      expect(screen.getByText("2")).toHaveAttribute("aria-hidden", "true");
    });
  });

  describe("given nothing left on the tab", () => {
    it("shows the name alone", () => {
      const { container } = renderWithI18n(
        <EditorTabLabel label="Wyniki" count={0} />,
      );

      expect(container.textContent?.trim()).toBe("Wyniki");
    });
  });
});
