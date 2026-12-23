import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MatchWeight } from "./MatchWeight";

describe("<MatchWeight />", () => {
  describe("given an answer's weight", () => {
    it("shows it as 'Waga ×n'", () => {
      const { container } = renderWithI18n(<MatchWeight weight={2} />);

      expect(container.textContent).toBe("Waga ×2");
    });
  });

  describe("given an imported weight outside the presets", () => {
    it("shows it as it is", () => {
      const { container } = renderWithI18n(<MatchWeight weight={6} />);

      expect(container.textContent).toBe("Waga ×6");
    });

    it("writes a fraction as the page's language does", () => {
      const { container } = renderWithI18n(<MatchWeight weight={1.5} />);

      expect(container.textContent).toBe("Waga ×1,5");
    });
  });
});
