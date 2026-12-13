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

  describe("given a party tile of the asset library", () => {
    it.each([
      "https://assets.mypolitics.pl/assets/library/party-pis.1ec6a461.svg",
      "https://assets.mypolitics.pl/assets/library/party-razem.5e6f7a8b.webp",
    ])("is a picture, whatever its format: %s", (address) => {
      expect(getImageKind(address)).toBe("picture");
    });
  });

  describe("given a vector file of a library kind the app does not know", () => {
    it("is a picture, as any SVG file: only an icon the app writes is a glyph (#250)", () => {
      expect(
        getImageKind(
          "https://assets.mypolitics.pl/assets/library/symbol-tree.0123abcd.svg",
        ),
      ).toBe("picture");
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
