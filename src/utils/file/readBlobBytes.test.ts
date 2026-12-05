import { describe, expect, it, vi } from "vitest";

import { readBlobBytes } from "./readBlobBytes";

describe("readBlobBytes()", () => {
  describe("given a blob", () => {
    it("resolves with its bytes", async () => {
      const bytes = await readBlobBytes(new Blob(["abc"]));

      expect([...new Uint8Array(bytes)]).toEqual([97, 98, 99]);
    });
  });

  describe("when the reader fails", () => {
    it("rejects", async () => {
      vi.spyOn(FileReader.prototype, "readAsArrayBuffer").mockImplementation(
        function (this: FileReader) {
          this.onerror?.(
            new ProgressEvent("error") as ProgressEvent<FileReader>,
          );
        },
      );

      await expect(readBlobBytes(new Blob(["abc"]))).rejects.toThrow();

      vi.restoreAllMocks();
    });
  });
});
