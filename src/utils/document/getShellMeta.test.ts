import { describe, expect, it } from "vitest";

import { getShellMeta } from "./getShellMeta";

describe("getShellMeta()", () => {
  describe("given the empty shell that serves the address of a result", () => {
    const meta = getShellMeta();

    it("names the quiz, not the result", () => {
      expect(meta).toEqual(
        expect.arrayContaining([
          { title: "Mój wynik w quizie myPolitics" },
          { property: "og:title", content: "Mój wynik w quizie myPolitics" },
        ]),
      );
    });

    it("lets search engines index it, as results may be (owner, 2026-12-05)", () => {
      expect(
        meta.filter((tag) => "name" in tag && tag.name === "robots"),
      ).toEqual([{ name: "robots", content: "index, follow" }]);
    });

    it("gives no canonical address", () => {
      expect(meta.some((tag) => "rel" in tag)).toBe(false);
    });
  });
});
