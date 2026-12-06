import { i18n } from "@lingui/core";
import { describe, expect, it, vi } from "vitest";

import { getQuestionMenuItems } from "./getQuestionMenuItems";

const handlers = () => ({
  onDuplicate: vi.fn(),
  onMove: vi.fn(),
  onDelete: vi.fn(),
});

describe("getQuestionMenuItems", () => {
  describe("given a quiz with categories", () => {
    it("offers duplicate, move and delete in order, delete in red", () => {
      const items = getQuestionMenuItems(i18n, {
        canMove: true,
        ...handlers(),
      });

      expect(items.map((item) => item.key)).toEqual([
        "duplicate",
        "move",
        "delete",
      ]);
      expect(items.map((item) => item.label)).toEqual([
        "Duplikuj pytanie",
        "Przenieś do kategorii",
        "Usuń pytanie",
      ]);
      expect(items.map((item) => item.isDanger)).toEqual([
        undefined,
        undefined,
        true,
      ]);
    });

    it("wires each item to its handler", () => {
      const given = handlers();
      const items = getQuestionMenuItems(i18n, { canMove: true, ...given });

      for (const item of items) item.onSelect();

      expect(given.onDuplicate).toHaveBeenCalledTimes(1);
      expect(given.onMove).toHaveBeenCalledTimes(1);
      expect(given.onDelete).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a quiz without categories", () => {
    it("leaves the move item out", () => {
      const items = getQuestionMenuItems(i18n, {
        canMove: false,
        ...handlers(),
      });

      expect(items.map((item) => item.key)).toEqual(["duplicate", "delete"]);
    });
  });
});
