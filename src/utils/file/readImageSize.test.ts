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

  describe("given a file it cannot decode", () => {
    it("rejects and frees the address", async () => {
      stubImage("error");

      await expect(readImageSize(new Blob(["x"]))).rejects.toThrow();
      expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:x");
    });
  });
});
