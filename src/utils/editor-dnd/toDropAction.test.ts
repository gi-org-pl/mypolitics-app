import { describe, expect, it } from "vitest";

import { toDropAction } from "./toDropAction";

const entry = (id: string, data?: unknown) => ({ id, data: { current: data } });
const pill = entry("pill-a", {
  kind: "orientation",
  orientationId: "a",
  label: "Rowerzysta",
});
const slot = entry("slot-1", {
  kind: "slot",
  targetId: "answer-1",
  label: "Zgadzam się",
});
const item = (id: string, listId = "questions") =>
  entry(`${listId}:${id}`, { kind: "item", listId, itemId: id, label: id });

describe("toDropAction()", () => {
  describe("given an orientation dropped on a slot", () => {
    it("places it there", () => {
      expect(toDropAction({ active: pill, over: slot })).toEqual({
        type: "place",
        orientationId: "a",
        targetId: "answer-1",
      });
    });
  });

  describe("given an orientation dropped on a slot that holds it already", () => {
    it("asks for nothing, so it is never there twice", () => {
      const holding = entry("slot-1", {
        kind: "slot",
        targetId: "answer-1",
        label: "Zgadzam się",
        orientationIds: ["b", "a"],
      });

      expect(toDropAction({ active: pill, over: holding })).toBeNull();
    });
  });

  describe("given an item dropped on another item of its list", () => {
    it("moves it there", () => {
      expect(toDropAction({ active: item("q1"), over: item("q3") })).toEqual({
        type: "reorder",
        listId: "questions",
        activeId: "q1",
        overId: "q3",
      });
    });
  });

  describe("given a drop that means nothing", () => {
    it("asks for nothing - also for the same item id in another list", () => {
      expect(toDropAction({ active: pill, over: null })).toBeNull();
      expect(toDropAction({ active: entry("x"), over: slot })).toBeNull();
      expect(toDropAction({ active: pill, over: entry("y") })).toBeNull();
      expect(toDropAction({ active: item("q1"), over: item("q1") })).toBeNull();
      expect(
        toDropAction({ active: item("q1"), over: item("a1", "answers") }),
      ).toBeNull();
      expect(toDropAction({ active: pill, over: item("q1") })).toBeNull();
      expect(toDropAction({ active: item("q1"), over: slot })).toBeNull();
    });
  });
});
