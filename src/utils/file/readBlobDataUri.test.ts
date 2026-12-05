import { afterEach, describe, expect, it, vi } from "vitest";

import { readBlobDataUri } from "./readBlobDataUri";

describe("readBlobDataUri()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given a blob", () => {
    it("resolves with its data URI", async () => {
      expect(
        await readBlobDataUri(new Blob(["abc"], { type: "text/plain" })),
      ).toBe("data:text/plain;base64,YWJj");
    });
  });

  describe("when the reader fails", () => {
    it("rejects", async () => {
      vi.spyOn(FileReader.prototype, "readAsDataURL").mockImplementation(
        function (this: FileReader) {
          this.onerror?.(
            new ProgressEvent("error") as ProgressEvent<FileReader>,
          );
        },
      );

      await expect(readBlobDataUri(new Blob(["abc"]))).rejects.toThrow();
    });
  });
});
