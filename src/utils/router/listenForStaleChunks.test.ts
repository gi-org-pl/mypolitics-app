import { afterEach, describe, expect, it, vi } from "vitest";

import { listenForStaleChunks } from "./listenForStaleChunks";
import { reloadOnStaleChunk } from "./reloadOnStaleChunk";

vi.mock("./reloadOnStaleChunk", () => ({ reloadOnStaleChunk: vi.fn() }));

type ManifestWindow = Window & {
  __reactRouterManifest?: { version?: string };
};

describe("listenForStaleChunks()", () => {
  afterEach(() => {
    delete (window as ManifestWindow).__reactRouterManifest;
    vi.mocked(reloadOnStaleChunk).mockClear();
  });

  describe("when a lazy import fails to load", () => {
    it("reloads into the live build, naming the build of the page", () => {
      (window as ManifestWindow).__reactRouterManifest = { version: "abc123" };
      const stop = listenForStaleChunks();

      window.dispatchEvent(new Event("vite:preloadError"));
      stop();

      expect(reloadOnStaleChunk).toHaveBeenCalledOnce();
      expect(reloadOnStaleChunk).toHaveBeenCalledWith(
        "abc123",
        expect.objectContaining({ getItem: expect.any(Function) }),
        expect.any(Function),
      );
    });
  });

  describe("when a lazy import fails to load offline", () => {
    it("leaves the page as it is, and reacts again once online", () => {
      const onLine = vi.spyOn(navigator, "onLine", "get");
      const stop = listenForStaleChunks();

      onLine.mockReturnValue(false);
      window.dispatchEvent(new Event("vite:preloadError"));

      expect(reloadOnStaleChunk).not.toHaveBeenCalled();

      onLine.mockReturnValue(true);
      window.dispatchEvent(new Event("vite:preloadError"));
      stop();
      onLine.mockRestore();

      expect(reloadOnStaleChunk).toHaveBeenCalledOnce();
    });
  });

  describe("when the reload is due", () => {
    it("reloads the page", () => {
      const reload = vi.fn();
      vi.stubGlobal("location", { reload });
      const stop = listenForStaleChunks();

      window.dispatchEvent(new Event("vite:preloadError"));
      stop();
      vi.mocked(reloadOnStaleChunk).mock.calls[0][2]();
      vi.unstubAllGlobals();

      expect(reload).toHaveBeenCalledOnce();
    });
  });

  describe("given a page without React Router's manifest", () => {
    it("passes no build, so nothing reloads", () => {
      const stop = listenForStaleChunks();

      window.dispatchEvent(new Event("vite:preloadError"));
      stop();

      expect(reloadOnStaleChunk).toHaveBeenCalledWith(
        undefined,
        expect.anything(),
        expect.any(Function),
      );
    });
  });

  describe("given no browser, as when the pages are prerendered", () => {
    it("listens to nothing", () => {
      vi.stubGlobal("window", undefined);
      const stop = listenForStaleChunks();
      vi.unstubAllGlobals();

      window.dispatchEvent(new Event("vite:preloadError"));
      stop();

      expect(reloadOnStaleChunk).not.toHaveBeenCalled();
    });
  });

  describe("once stopped", () => {
    it("no longer reacts", () => {
      listenForStaleChunks()();

      window.dispatchEvent(new Event("vite:preloadError"));

      expect(reloadOnStaleChunk).not.toHaveBeenCalled();
    });
  });
});
