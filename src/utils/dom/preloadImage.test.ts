import { afterEach, describe, expect, it, vi } from "vitest";

import { preloadImage } from "./preloadImage";

const stubImage = () => {
  const sources: string[] = [];

  vi.stubGlobal(
    "Image",
    class {
      set src(value: string) {
        sources.push(value);
      }
    },
  );

  return sources;
};

describe("preloadImage()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a URL", () => {
    it("starts fetching it", () => {
      const sources = stubImage();

      preloadImage("/a.png");

      expect(sources).toEqual(["/a.png"]);
    });
  });

  describe("given no URL", () => {
    it("fetches nothing", () => {
      const sources = stubImage();

      preloadImage();
      preloadImage("");

      expect(sources).toEqual([]);
    });
  });

  describe("where there are no images", () => {
    it("does nothing", () => {
      vi.stubGlobal("Image", undefined);

      expect(() => preloadImage("/a.png")).not.toThrow();
    });
  });
});
