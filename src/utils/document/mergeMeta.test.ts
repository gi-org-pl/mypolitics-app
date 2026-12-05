import { describe, expect, it } from "vitest";

import { mergeMeta } from "./mergeMeta";

const BASE = [
  { title: "myPolitics" },
  { property: "og:title", content: "myPolitics" },
  { charSet: "utf-8" },
];

describe("mergeMeta()", () => {
  describe("given tags that set nothing the base has", () => {
    it("keeps the base and adds them after it", () => {
      expect(mergeMeta(BASE, [{ name: "robots", content: "noindex" }])).toEqual(
        [...BASE, { name: "robots", content: "noindex" }],
      );
    });
  });

  describe("given tags that set what the base has", () => {
    it("replaces those tags and keeps the rest, tags without a key included", () => {
      expect(
        mergeMeta(BASE, [
          { title: "Wynik | myPolitics" },
          { property: "og:title", content: "Wynik" },
        ]),
      ).toEqual([
        { charSet: "utf-8" },
        { title: "Wynik | myPolitics" },
        { property: "og:title", content: "Wynik" },
      ]);
    });
  });

  describe("given no tags of its own", () => {
    it("gives the base", () => {
      expect(mergeMeta(BASE, [])).toEqual(BASE);
    });
  });
});
