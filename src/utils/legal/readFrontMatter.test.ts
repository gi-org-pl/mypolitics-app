import { describe, expect, it } from "vitest";

import { readFrontMatter } from "./readFrontMatter";

describe("readFrontMatter()", () => {
  describe("given a block of fields and a body", () => {
    const source = [
      "---",
      "title: Regulamin serwisu",
      'version: "1.0"',
      "# a comment line",
      "",
      "lastUpdated: '2023-09-17'",
      "---",
      "## I. Pojęcia ogólne",
      "",
      "Tekst.",
    ].join("\n");

    it("reads every field and unquotes its value", () => {
      expect(readFrontMatter(source).data).toEqual({
        title: "Regulamin serwisu",
        version: "1.0",
        lastUpdated: "2023-09-17",
      });
    });

    it("returns the Markdown after the block", () => {
      expect(readFrontMatter(source).body).toBe(
        "## I. Pojęcia ogólne\n\nTekst.",
      );
    });
  });

  describe("given a key that is repeated", () => {
    it("collects its values into a list, in order", () => {
      const source = [
        "---",
        "history: 1.0 | 2023-09-17 | Pierwsza",
        "history: 1.1 | 2024-01-02 | Druga",
        "history: 1.2 | 2024-02-03 | Trzecia",
        "---",
        "",
      ].join("\n");

      expect(readFrontMatter(source).data.history).toEqual([
        "1.0 | 2023-09-17 | Pierwsza",
        "1.1 | 2024-01-02 | Druga",
        "1.2 | 2024-02-03 | Trzecia",
      ]);
    });
  });

  describe("given Windows line endings", () => {
    it("reads the block and the body the same way", () => {
      const { data, body } = readFrontMatter(
        "---\r\ntitle: Polityka\r\n---\r\nTekst\r\n",
      );

      expect(data).toEqual({ title: "Polityka" });
      expect(body).toBe("Tekst\n");
    });
  });

  describe("given a value with a colon and an empty value", () => {
    it("keeps everything after the first colon, and an empty text", () => {
      const { data } = readFrontMatter("---\nnote: a: b\nempty:\n---\n");

      expect(data).toEqual({ note: "a: b", empty: "" });
    });
  });

  describe("given a file without front matter", () => {
    it("throws", () => {
      expect(() => readFrontMatter("## Tytuł\n")).toThrow(/starts with/);
    });
  });

  describe("given a block that is not closed", () => {
    it("throws", () => {
      expect(() => readFrontMatter("---\ntitle: X\n")).toThrow(/not closed/);
    });
  });

  describe("given a line that is not a field", () => {
    it("throws and names the line", () => {
      expect(() => readFrontMatter("---\n- item\n---\n")).toThrow(/- item/);
    });
  });
});
