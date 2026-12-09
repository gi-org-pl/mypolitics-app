import { describe, expect, it } from "vitest";

import { formatFileSize } from "./formatFileSize";

describe("formatFileSize", () => {
  describe("given a file of a few megabytes", () => {
    it("writes megabytes with one decimal in the locale's form", () => {
      expect(formatFileSize(4.2 * 1024 * 1024, "pl")).toBe("4,2 MB");
      expect(formatFileSize(4.2 * 1024 * 1024, "en")).toBe("4.2 MB");
    });
  });

  describe("given a file under a megabyte", () => {
    it("writes whole kilobytes", () => {
      expect(formatFileSize(600 * 1024, "en")).toBe("600 kB");
    });
  });

  describe("given a file of a few bytes", () => {
    it("writes at least one kilobyte", () => {
      expect(formatFileSize(10, "en")).toBe("1 kB");
    });
  });
});
