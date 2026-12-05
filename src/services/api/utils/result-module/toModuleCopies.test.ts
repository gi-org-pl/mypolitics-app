import { describe, expect, it } from "vitest";

import { toModuleCopies } from "./toModuleCopies";

describe("toModuleCopies()", () => {
  describe("given a list of texts", () => {
    it("keeps each text by its key, as it was saved", () => {
      expect(
        toModuleCopies([
          { key: "title", value: "  Partie\n" },
          { key: "label.link", value: "" },
          { key: "note", value: "Uwaga" },
        ]),
      ).toStrictEqual({ title: "  Partie\n", "label.link": "", note: "Uwaga" });
    });
  });

  describe("given a pair that cannot be read", () => {
    it.each([
      ["a pair that leaves the key out", { value: "Partie" }],
      ["a blank key", { key: " ", value: "Partie" }],
      ["a value that is a number", { key: "title", value: 7 }],
      [
        "a value that holds each language",
        { key: "title", value: { pl: "Partie" } },
      ],
      ["something that is not a pair", "title"],
    ])("skips it: %s", (_, pair) => {
      expect(
        toModuleCopies([pair, { key: "description", value: "Opis" }]),
      ).toStrictEqual({ description: "Opis" });
    });
  });

  describe("given two texts with the same key", () => {
    it("keeps the first that can be read", () => {
      expect(
        toModuleCopies([
          { key: "title", value: 7 },
          { key: "title", value: "Pierwszy" },
          { key: "title", value: "Drugi" },
        ]),
      ).toStrictEqual({ title: "Pierwszy" });
    });
  });

  describe("given something that is not a list", () => {
    it.each([
      [undefined],
      [null],
      ["title"],
      [{ title: "Partie" }],
    ])("holds no texts for %j", (pairs) => {
      expect(toModuleCopies(pairs)).toStrictEqual({});
    });
  });
});
