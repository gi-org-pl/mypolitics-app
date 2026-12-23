import { describe, expect, it, vi } from "vitest";

import { STALE_CHUNK_RELOAD_STORAGE_KEY } from "@/constants/storage";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { reloadOnStaleChunk } from "./reloadOnStaleChunk";

describe("reloadOnStaleChunk()", () => {
  describe("given a build the tab has not reloaded from", () => {
    it("reloads and keeps the build", () => {
      const storage = createMemoryStorage();
      const reload = vi.fn();

      reloadOnStaleChunk("build-a", storage, reload);

      expect(reload).toHaveBeenCalledOnce();
      expect(storage.getItem(STALE_CHUNK_RELOAD_STORAGE_KEY)).toBe("build-a");
    });
  });

  describe("given the tab already reloaded from this build", () => {
    it("does not reload again", () => {
      const storage = createMemoryStorage();
      const reload = vi.fn();

      storage.setItem(STALE_CHUNK_RELOAD_STORAGE_KEY, "build-a");
      reloadOnStaleChunk("build-a", storage, reload);

      expect(reload).not.toHaveBeenCalled();
    });
  });

  describe("given the tab reloaded from an earlier build", () => {
    it("reloads from the new one", () => {
      const storage = createMemoryStorage();
      const reload = vi.fn();

      storage.setItem(STALE_CHUNK_RELOAD_STORAGE_KEY, "build-a");
      reloadOnStaleChunk("build-b", storage, reload);

      expect(reload).toHaveBeenCalledOnce();
      expect(storage.getItem(STALE_CHUNK_RELOAD_STORAGE_KEY)).toBe("build-b");
    });
  });

  describe("given no build to name", () => {
    it("does not reload", () => {
      const reload = vi.fn();

      reloadOnStaleChunk(undefined, createMemoryStorage(), reload);

      expect(reload).not.toHaveBeenCalled();
    });
  });

  describe("given a storage that drops the write", () => {
    it("does not reload, as every next load would reload again", () => {
      const storage = {
        ...createMemoryStorage(),
        setItem: () => undefined,
      };
      const reload = vi.fn();

      reloadOnStaleChunk("build-a", storage, reload);

      expect(reload).not.toHaveBeenCalled();
    });
  });

  describe("given no storage", () => {
    it("does not reload", () => {
      const reload = vi.fn();

      reloadOnStaleChunk("build-a", undefined, reload);

      expect(reload).not.toHaveBeenCalled();
    });
  });
});
