import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LanguageFlag } from "./LanguageFlag";

describe("<LanguageFlag />", () => {
  describe("given a language of the table", () => {
    it("draws its flag as decoration", () => {
      const { container } = render(<LanguageFlag code="pl" />);

      expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe(
        "true",
      );
      expect(container.querySelector("img")?.getAttribute("alt")).toBe("");
    });
  });

  describe("given a language the table does not know", () => {
    it("shows its code in the frame", () => {
      const { container } = render(<LanguageFlag code="fr" />);

      expect(container.querySelector("img")).toBeNull();
      expect(container.textContent).toBe("fr");
    });
  });
});
