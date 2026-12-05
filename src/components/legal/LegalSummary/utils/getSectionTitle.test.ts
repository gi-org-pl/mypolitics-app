import { describe, expect, it } from "vitest";

import { getSectionTitle } from "./getSectionTitle";

const ITEM = {
  icon: "rights" as const,
  heading: "Twoje prawa",
  text: "Możesz żądać dostępu do danych.",
  section: "prawa-uzytkownika",
};

describe("getSectionTitle()", () => {
  describe("given the headings of the document", () => {
    it("names the section by the text of its heading", () => {
      expect(
        getSectionTitle(ITEM, [
          { id: "cele", text: "Cele", level: 2 },
          { id: "prawa-uzytkownika", text: "Prawa użytkownika", level: 2 },
        ]),
      ).toBe("Prawa użytkownika");
    });
  });

  describe("given no heading with that anchor", () => {
    it("falls back to the heading of the point", () => {
      expect(getSectionTitle(ITEM, [])).toBe("Twoje prawa");
    });
  });
});
