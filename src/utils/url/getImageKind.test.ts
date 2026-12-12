import { getImageKind } from "./getImageKind";

describe("getImageKind()", () => {
  describe("given an icon the app wrote into the address", () => {
    it("is a glyph", () => {
      expect(getImageKind("data:image/svg+xml,%3Csvg/%3E")).toBe("glyph");
    });
  });

  describe("given the address of an SVG file", () => {
    it("is a picture: no external SVG is drawn as an icon", () => {
      expect(getImageKind("https://example.com/icons/pacyfizm.svg")).toBe(
        "picture",
      );
    });
  });

  describe("given any other address", () => {
    it("is a picture", () => {
      expect(getImageKind("https://example.com/identities/patriot.png")).toBe(
        "picture",
      );
    });
  });

  describe("given no address", () => {
    it("is a picture", () => {
      expect(getImageKind()).toBe("picture");
    });
  });
});
