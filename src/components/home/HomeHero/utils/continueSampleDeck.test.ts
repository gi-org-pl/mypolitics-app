import { describe, expect, it } from "vitest";

import { continueSampleDeck } from "./continueSampleDeck";

const ITEMS = ["a", "b", "c", "d"];
// A random of 0.9999 leaves a shuffled round in the order of the items.
const IN_ORDER = () => 0.9999;

describe("continueSampleDeck()", () => {
  describe("given the rest of a round and the same items", () => {
    it("keeps the rest as it is", () => {
      expect(continueSampleDeck(["c", "d"], ITEMS, "b")).toEqual(["c", "d"]);
    });
  });

  describe("given fewer items than the round was drawn from", () => {
    it("keeps only the items still given, in their order", () => {
      expect(continueSampleDeck(["a", "c", "d"], ["a", "b", "d"], "b")).toEqual(
        ["a", "d"],
      );
    });

    it("moves the example on the card now to the end, so it does not follow itself", () => {
      expect(continueSampleDeck(["b", "c", "d"], ["b", "d"], "b")).toEqual([
        "d",
        "b",
      ]);
    });

    it("starts a new round when only the example on the card now is left", () => {
      const deck = continueSampleDeck(["c", "b"], ["a", "b"], "b", IN_ORDER);

      expect(deck).toEqual(["a", "b"]);
    });
  });

  describe("given an empty round", () => {
    it("starts a new one that does not start with the example on the card now", () => {
      const deck = continueSampleDeck([], ITEMS, "a", IN_ORDER);

      expect(deck[0]).not.toBe("a");
      expect([...deck].sort()).toEqual(ITEMS);
    });
  });

  describe("given a single item, on the card now", () => {
    it("returns it, as there is nothing else to show", () => {
      expect(continueSampleDeck(["a"], ["a"], "a")).toEqual(["a"]);
    });
  });
});
