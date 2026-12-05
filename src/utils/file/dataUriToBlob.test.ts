import { describe, expect, it } from "vitest";

import { dataUriToBlob } from "./dataUriToBlob";

describe("dataUriToBlob()", () => {
  describe("given a base64 data URI", () => {
    it("returns a blob of its type and size", () => {
      const blob = dataUriToBlob("data:image/png;base64,YWJj");

      expect([blob?.type, blob?.size]).toEqual(["image/png", 3]);
    });
  });

  describe("given a plain data URI", () => {
    it("returns its decoded text as a blob", () => {
      expect(dataUriToBlob("data:text/plain,a%20b")?.size).toBe(3);
    });
  });

  describe("given text that is not a data URI, or broken base64", () => {
    it("returns nothing", () => {
      expect(dataUriToBlob("https://example.org/a.png")).toBeUndefined();
      expect(dataUriToBlob("data:image/png;base64,%%%")).toBeUndefined();
    });
  });
});
