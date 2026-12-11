import { describe, expect, it } from "vitest";

import { createTestContext } from "./aiReply.fixtures";
import { readAiPair } from "./readAiPair";

const PLACE = { list: "orientations" as const, index: 1 };

describe("readAiPair()", () => {
  describe("given a text in copies", () => {
    it("answers a copy in the quiz's default language", () => {
      const context = createTestContext();

      expect(
        readAiPair(
          "orientation",
          { key: "name", value: "Miasto pieszych" },
          { place: PLACE, list: "copies" },
          context,
        ),
      ).toEqual({
        list: "copies",
        copy: { key: "name", lang: "pl", value: "Miasto pieszych" },
      });
    });

    it("keeps the language a copy names", () => {
      expect(
        readAiPair(
          "orientation",
          { key: "name", lang: "en", value: "Walkers" },
          { place: PLACE, list: "copies" },
          createTestContext(),
        ),
      ).toEqual({
        list: "copies",
        copy: { key: "name", lang: "en", value: "Walkers" },
      });
    });
  });

  describe("given a pair in the list its key does not belong to", () => {
    it("answers it in the right list", () => {
      expect(
        readAiPair(
          "orientation",
          { key: "color", value: "#3E9B5B" },
          { place: PLACE, list: "copies" },
          createTestContext(),
        ),
      ).toEqual({ list: "config", pair: { key: "color", value: "#3E9B5B" } });
    });
  });

  describe("given a key a reply may not write", () => {
    it.each([
      ["an image", "orientation", "image"],
      ["a link", "orientation", "website"],
      ["an avatar part", "orientation", "avatar.part.hair"],
      ["the official flag", "quiz", "official"],
      ["the banner", "quiz", "image.banner"],
      ["a key no table knows", "question", "secret"],
    ] as const)("skips %s and counts it", (_, entity, key) => {
      const context = createTestContext();

      expect(
        readAiPair(
          entity,
          { key, value: "https://example.com/a.png" },
          { list: "config" },
          context,
        ),
      ).toBeUndefined();
      expect(context.skipped.count).toBe(1);
      expect(context.problems).toEqual([]);
    });
  });

  describe("given a value its key would not take", () => {
    it("reports a colour in another format as an invalid field", () => {
      const context = createTestContext();

      readAiPair(
        "orientation",
        { key: "color", value: "zielony" },
        { place: PLACE, list: "config" },
        context,
      );

      expect(context.problems).toEqual([
        {
          code: "invalid-field",
          place: PLACE,
          field: "color",
          value: "zielony",
        },
      ]);
    });

    it("reports a step the editor does not know as an unknown value", () => {
      const context = createTestContext();

      readAiPair(
        "answer",
        { key: "step", value: "neutral" },
        { list: "config" },
        context,
      );

      expect(context.problems).toEqual([
        { code: "unknown-value", field: "step", value: "neutral" },
      ]);
    });

    it("reports a title over 120 characters", () => {
      const context = createTestContext();

      readAiPair(
        "quiz",
        { key: "title", value: "x".repeat(121) },
        { list: "copies" },
        context,
      );

      expect(context.problems[0]).toMatchObject({
        code: "invalid-field",
        field: "title",
      });
    });

    it("reports a value that is not a text, number or boolean", () => {
      const context = createTestContext();

      readAiPair(
        "answer",
        { key: "weight", value: [2] },
        { list: "config" },
        context,
      );

      expect(context.problems).toEqual([
        { code: "invalid-field", field: "weight", value: "[2]" },
      ]);
    });
  });

  describe("given a pair with no key", () => {
    it.each([
      ["a text", "Miasto"],
      ["an object without a key", { value: "Miasto" }],
      ["a blank key", { key: " ", value: "Miasto" }],
    ])("reports the list for %s", (_, pair) => {
      const context = createTestContext();

      expect(
        readAiPair(
          "orientation",
          pair,
          { place: PLACE, list: "copies" },
          context,
        ),
      ).toBeUndefined();
      expect(context.problems[0]).toMatchObject({
        code: "invalid-field",
        place: PLACE,
        field: "copies",
      });
    });
  });

  describe("given a copy with a language that is not a code", () => {
    it("reports the language of the key", () => {
      const context = createTestContext();

      readAiPair(
        "question",
        { key: "text", lang: 1, value: "Pytanie" },
        { list: "copies" },
        context,
      );

      expect(context.problems).toEqual([
        { code: "invalid-field", field: "text.lang", value: "1" },
      ]);
    });
  });
});
