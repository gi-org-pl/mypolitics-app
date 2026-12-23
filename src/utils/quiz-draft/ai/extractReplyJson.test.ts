import { describe, expect, it } from "vitest";

import { extractReplyJson } from "./extractReplyJson";

describe("extractReplyJson()", () => {
  describe("given a reply with the JSON in a code block among words", () => {
    it("answers what the block holds", () => {
      expect(
        extractReplyJson('Oto quiz:\n```json\n{ "a": 1 }\n```\nGotowe.'),
      ).toEqual({ ok: true, json: '{ "a": 1 }' });
    });

    it("reads a block with no language after the fence", () => {
      expect(extractReplyJson('```\n{ "a": 1 }\n```')).toEqual({
        ok: true,
        json: '{ "a": 1 }',
      });
    });
  });

  describe("given three backticks inside a text of the JSON", () => {
    it.each([
      ["in the middle", '{ "text": "Co robi ```git add```?", "a": 1 }'],
      ["at its end", '{\n  "text": "Co robi ```git add```",\n  "a": 1\n}'],
    ])("answers the whole block: %s", (_, json) => {
      expect(
        extractReplyJson(
          `Oto quiz:\n\`\`\`json\n${json}\n\`\`\`\nUzupełnij {x}.`,
        ),
      ).toEqual({ ok: true, json });
    });
  });

  describe("given a block closed on its last line", () => {
    it("answers what the block holds", () => {
      expect(
        extractReplyJson('```json\n{ "a": 1 }```\nUzupełnij {x}.'),
      ).toEqual({ ok: true, json: '{ "a": 1 }' });
    });
  });

  describe("given several code blocks", () => {
    it("answers the longest one that holds an object", () => {
      const text = [
        '```json\n{ "short": 1 }\n```',
        "```bash\nnpm install\nnpm run something-long-enough\n```",
        '```json\n{ "the": "longest object" }\n```',
      ].join("\n");

      expect(extractReplyJson(text)).toEqual({
        ok: true,
        json: '{ "the": "longest object" }',
      });
    });
  });

  describe("given bare JSON with words around it", () => {
    it("answers the text from the first { to the last }", () => {
      expect(extractReplyJson('Quiz: { "a": { "b": 1 } } - koniec')).toEqual({
        ok: true,
        json: '{ "a": { "b": 1 } }',
      });
    });
  });

  describe("given a block that is not closed (a cut reply)", () => {
    it("falls back to the braces", () => {
      expect(extractReplyJson('```json\n{ "a": 1 }\n')).toEqual({
        ok: true,
        json: '{ "a": 1 }',
      });
    });
  });

  describe("given nothing but whitespace", () => {
    it("answers that the text is empty", () => {
      expect(extractReplyJson("  \n ")).toEqual({ ok: false, code: "empty" });
    });
  });

  describe("given a text over the limit", () => {
    it("answers that it is too large, whatever it holds", () => {
      expect(extractReplyJson('{ "a": "12345" }', 10)).toEqual({
        ok: false,
        code: "too-large",
      });
    });
  });

  describe("given a text with no object", () => {
    it.each([
      ["words only", "Nie mogę tego zrobić."],
      ["a closing brace before the opening one", "} {"],
    ])("answers that there is no JSON: %s", (_, text) => {
      expect(extractReplyJson(text)).toEqual({ ok: false, code: "no-json" });
    });
  });
});
