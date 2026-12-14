import { describe, expect, it } from "vitest";

import { toEditorKeys } from "./toEditorKeys";

describe("toEditorKeys()", () => {
  describe("given settings and texts in several languages", () => {
    const keys = toEditorKeys({
      config: [
        { key: "website", value: "https://example.com" },
        { key: "hidden", value: true },
        { key: "importance", value: 2 },
      ],
      copies: [
        { key: "slogan", lang: "pl", value: "Naprzód" },
        { key: "slogan", lang: "uk", value: "Вперед" },
        { key: "slogan", lang: "de", value: "Vorwärts" },
        { key: "name.m", lang: "pl", value: "Kandydat" },
      ],
    });

    it("sends every setting as it is", () => {
      expect(keys.config).toEqual([
        { key: "website", value: "https://example.com" },
        { key: "hidden", value: true },
        { key: "importance", value: 2 },
      ]);
    });

    it("groups the texts by key, under the API's language codes, without a language the API does not have", () => {
      expect(keys.copies).toEqual([
        { key: "slogan", value: { pl: "Naprzód", ua: "Вперед" } },
        { key: "name.m", value: { pl: "Kandydat" } },
      ]);
    });
  });

  describe("given keys sent in fields of their own", () => {
    it("leaves them out, a key ending in .* covering every key it starts", () => {
      expect(
        toEditorKeys(
          {
            config: [
              { key: "color", value: "#112233" },
              { key: "avatar.style", value: "05" },
              { key: "avatar.part.hair", value: "3" },
              { key: "official", value: true },
            ],
            copies: [
              { key: "name", lang: "pl", value: "Partia" },
              { key: "slogan", lang: "pl", value: "Naprzód" },
            ],
          },
          { config: ["color", "avatar.*"], copies: ["name"] },
        ),
      ).toEqual({
        config: [{ key: "official", value: true }],
        copies: [{ key: "slogan", value: { pl: "Naprzód" } }],
      });
    });
  });

  describe("given what the API would refuse", () => {
    it("leaves out keys of other characters, blank or too long texts and numbers that are not finite", () => {
      expect(
        toEditorKeys({
          config: [
            { key: "with space", value: "x" },
            { key: "empty", value: " " },
            { key: "long", value: "x".repeat(5001) },
            { key: "infinite", value: Number.POSITIVE_INFINITY },
            { key: "kept", value: 0 },
          ],
          copies: [
            { key: "blank", lang: "pl", value: "   " },
            { key: "ok", lang: "pl", value: "Tak" },
          ],
        }),
      ).toEqual({
        config: [{ key: "kept", value: 0 }],
        copies: [{ key: "ok", value: { pl: "Tak" } }],
      });
    });

    it("sends at most 100 entries of each list", () => {
      const config = Array.from({ length: 120 }, (_, index) => ({
        key: `k${index}`,
        value: index,
      }));

      expect(toEditorKeys({ config, copies: [] }).config).toHaveLength(100);
    });
  });
});
