import "fake-indexeddb/auto";

import { afterEach, describe, expect, it, vi } from "vitest";

import { createBrowserDraftStore } from "./createBrowserDraftStore";

describe("createBrowserDraftStore()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given a browser with IndexedDB", () => {
    it("returns a persistent store", () => {
      expect(createBrowserDraftStore().isPersistent).toBe(true);
    });
  });

  describe("given a browser without IndexedDB", () => {
    it("returns a store in memory, marked as not persistent", async () => {
      vi.stubGlobal("indexedDB", undefined);

      const { store, isPersistent } = createBrowserDraftStore();

      expect(isPersistent).toBe(false);
      expect(await store.list()).toEqual([]);
    });
  });
});
