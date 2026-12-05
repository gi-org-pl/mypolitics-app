import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const loadFresh = async () => {
  vi.resetModules();

  return (await import("./loadEmojiFont")).loadEmojiFont;
};

describe("loadEmojiFont()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a browser with font loading", () => {
    const faces: { family: string; source: string; range?: string }[] = [];
    const add = vi.fn();

    beforeEach(() => {
      faces.length = 0;
      add.mockClear();
      vi.stubGlobal(
        "FontFace",
        class {
          constructor(
            family: string,
            source: string,
            descriptors: { unicodeRange?: string },
          ) {
            faces.push({ family, source, range: descriptors.unicodeRange });
          }
        },
      );
      Object.defineProperty(document, "fonts", {
        configurable: true,
        value: { add },
      });
    });

    it("registers every subset from its .woff file with its code point range, once", async () => {
      const loadEmojiFont = await loadFresh();

      loadEmojiFont();
      loadEmojiFont();

      expect(add).toHaveBeenCalledTimes(11);
      expect(faces.every(({ family }) => family === "Emoji Avatar")).toBe(true);
      expect(
        faces.every(({ source }) => /\.woff"\) format\("woff"\)$/.test(source)),
      ).toBe(true);
      expect(faces.map(({ range }) => range)).toContain("U+1f1e6-1f1ff");
    });
  });

  describe("given no font loading", () => {
    it("registers nothing", async () => {
      vi.stubGlobal("FontFace", undefined);
      const add = vi.fn();

      Object.defineProperty(document, "fonts", {
        configurable: true,
        value: { add },
      });
      const loadEmojiFont = await loadFresh();

      loadEmojiFont();

      expect(add).not.toHaveBeenCalled();
    });
  });
});
