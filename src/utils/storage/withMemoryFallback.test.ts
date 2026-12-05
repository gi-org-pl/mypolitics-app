import { describe, expect, it } from "vitest";

import type { TextStorage } from "@/types/storage";

import { createMemoryStorage } from "./createMemoryStorage";
import { withMemoryFallback } from "./withMemoryFallback";

// A storage that takes no write, as a full or restricted browser storage.
const createRefusingStorage = (): TextStorage => ({
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
});

describe("withMemoryFallback()", () => {
  describe("given a storage that takes writes", () => {
    it("writes to it and reads from it", () => {
      const storage = createMemoryStorage();
      const stored = withMemoryFallback(storage);

      stored.setItem("key", "value");

      expect(storage.getItem("key")).toBe("value");
      expect(stored.getItem("key")).toBe("value");
    });

    it("reads what another tab wrote to the storage since", () => {
      const storage = createMemoryStorage();
      const stored = withMemoryFallback(storage);

      stored.setItem("key", "mine");
      storage.setItem("key", "theirs");

      expect(stored.getItem("key")).toBe("theirs");
    });

    it("finds nothing once another tab removed the value", () => {
      const storage = createMemoryStorage();
      const stored = withMemoryFallback(storage);

      stored.setItem("key", "mine");
      storage.removeItem("key");

      expect(stored.getItem("key")).toBeNull();
    });

    it("removes from it", () => {
      const storage = createMemoryStorage();
      const stored = withMemoryFallback(storage);

      stored.setItem("key", "value");
      stored.removeItem("key");

      expect(storage.getItem("key")).toBeNull();
      expect(stored.getItem("key")).toBeNull();
    });
  });

  describe("given a storage that refuses writes", () => {
    it("keeps the value in memory", () => {
      const stored = withMemoryFallback(createRefusingStorage());

      stored.setItem("key", "value");

      expect(stored.getItem("key")).toBe("value");
    });

    it("forgets it when it is removed", () => {
      const stored = withMemoryFallback(createRefusingStorage());

      stored.setItem("key", "value");
      stored.removeItem("key");

      expect(stored.getItem("key")).toBeNull();
    });
  });

  describe("given a storage that takes a write again", () => {
    it("reads the storage, not the value it refused before", () => {
      const storage = createMemoryStorage();
      let isRefusing = true;
      const flaky: TextStorage = {
        ...storage,
        setItem: (key, value) => {
          if (!isRefusing) storage.setItem(key, value);
        },
      };
      const stored = withMemoryFallback(flaky);

      stored.setItem("key", "refused");
      isRefusing = false;
      stored.setItem("key", "taken");
      storage.setItem("key", "theirs");

      expect(stored.getItem("key")).toBe("theirs");
    });
  });
});
