import { afterEach, describe, expect, it, vi } from "vitest";

import { readImageSize } from "./readImageSize";

describe("readImageSize()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const stubImage = (outcome: "load" | "error") => {
    vi.stubGlobal(
      "Image",
      class {
        naturalWidth = 1200;
        naturalHeight = 630;
        onload?: () => void;
        onerror?: () => void;
        set src(_value: string) {
          queueMicrotask(() =>
            outcome === "load" ? this.onload?.() : this.onerror?.(),
          );
        }
      },
    );
    URL.createObjectURL = vi.fn(() => "blob:x");
    URL.revokeObjectURL = vi.fn();
  };

  describe("given an image the browser decodes", () => {
    it("resolves with its size and frees the address", async () => {
      stubImage("load");

      expect(await readImageSize(new Blob(["x"]))).toEqual({
        width: 1200,
        height: 630,
      });
      expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:x");
    });
  });

  describe("given an SVG", () => {
    it("returns the size it declares, without decoding it", async () => {
      stubImage("error");
      const file = (content: string) =>
        new Blob([content], { type: "image/svg+xml" });

      expect(
        await readImageSize(
          file(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"/>',
          ),
        ),
      ).toEqual({
        width: 512,
        height: 512,
      });
      await expect(
        readImageSize(file('<svg xmlns="http://www.w3.org/2000/svg"/>')),
      ).rejects.toThrow();
    });
  });

  describe("given a file it cannot decode", () => {
    it("rejects and frees the address", async () => {
      stubImage("error");

      await expect(readImageSize(new Blob(["x"]))).rejects.toThrow();
      expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:x");
    });
  });
});
