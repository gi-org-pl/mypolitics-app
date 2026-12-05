import { afterEach, describe, expect, it, vi } from "vitest";

import { readBlobText } from "./readBlobText";

describe("readBlobText()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a file", () => {
    it("reads its text", async () => {
      expect(await readBlobText(new Blob(["<svg/>"]))).toBe("<svg/>");
    });
  });

  describe("given a file the reader fails on", () => {
    it("rejects with the reader's error", async () => {
      const failure = new Error("unreadable");

      vi.stubGlobal(
        "FileReader",
        class {
          error = failure;
          onerror?: () => void;
          readAsText() {
            queueMicrotask(() => this.onerror?.());
          }
        },
      );

      await expect(readBlobText(new Blob(["x"]))).rejects.toBe(failure);
    });
  });
});
