import { describe, expect, it } from "vitest";

import { toAuthorInitials } from "./toAuthorInitials";

describe("toAuthorInitials()", () => {
  describe("given an organisation", () => {
    it("leaves its legal form out", () => {
      expect(toAuthorInitials("Fundacja Generacja Innowacja")).toBe("GI");
      expect(toAuthorInitials("Fundacja")).toBe("F");
    });
  });

  describe("given any other name", () => {
    it("takes the first letters of its first two words", () => {
      expect(toAuthorInitials("autor testowy quizu")).toBe("AT");
    });

    it("takes a whole emoji", () => {
      expect(toAuthorInitials("🌳 Zieloni Razem")).toBe("🌳Z");
    });
  });
});
