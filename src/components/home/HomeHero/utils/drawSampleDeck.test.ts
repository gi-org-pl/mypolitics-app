import { describe, expect, it } from "vitest";

import { drawSampleDeck } from "./drawSampleDeck";

const ITEMS = ["a", "b", "c", "d"];

describe("drawSampleDeck()", () => {
  describe("given items", () => {
    it("holds each of them once", () => {
      expect([...drawSampleDeck(ITEMS, undefined)].sort()).toEqual(ITEMS);
    });
  });

  describe("given a shuffle that would start with the last example", () => {
    it("moves that example to the end of the round", () => {
      // A random of 0.9999 leaves the items in their order.
      const deck = drawSampleDeck(ITEMS, "a", () => 0.9999);

      expect(deck[0]).not.toBe("a");
      expect(deck.at(-1)).toBe("a");
      expect([...deck].sort()).toEqual(ITEMS);
    });
  });

  describe("given any random order", () => {
    it("never starts with the last example", () => {
      for (let round = 0; round < 200; round += 1) {
        expect(drawSampleDeck(ITEMS, "c")[0]).not.toBe("c");
      }
    });
  });

  describe("given a single item", () => {
    it("returns it, as there is nothing else to show", () => {
      expect(drawSampleDeck(["a"], "a")).toEqual(["a"]);
    });
  });
});
