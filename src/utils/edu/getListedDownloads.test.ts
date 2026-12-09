import { describe, expect, it } from "vitest";

import { getListedDownloads } from "./getListedDownloads";

describe("getListedDownloads", () => {
  describe("given files with and without an address", () => {
    it("keeps only those with one, in their order", () => {
      expect(
        getListedDownloads([
          { id: "a", name: { id: "A" }, format: "PDF", url: "https://x/a.pdf" },
          { id: "b", name: { id: "B" }, format: "PDF" },
          { id: "c", name: { id: "C" }, format: "ZIP", url: "https://x/c.zip" },
        ]).map((file) => file.id),
      ).toEqual(["a", "c"]);
    });
  });
});
