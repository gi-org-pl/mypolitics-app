import { renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";

import { useAssetPreview } from "./useAssetPreview";

const asset = (id: string, uri: string) => ({
  id,
  uri,
  mime: "image/png",
  width: 512,
  height: 512,
});

describe("useAssetPreview()", () => {
  beforeEach(() => {
    URL.createObjectURL = vi.fn(() => "blob:preview");
    URL.revokeObjectURL = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given no image", () => {
    it("shows nothing", () => {
      const { result } = renderHook(() =>
        useAssetPreview(createMemoryDraftStore(), undefined),
      );

      expect(result.current).toBeUndefined();
    });
  });

  describe("given an image on the web", () => {
    it("shows it from its own address", () => {
      const { result } = renderHook(() =>
        useAssetPreview(
          createMemoryDraftStore(),
          asset("a", "https://example.com/logo.png"),
        ),
      );

      expect(result.current).toBe("https://example.com/logo.png");
    });
  });

  describe("given an image kept in this browser", () => {
    it("shows the stored copy, and lets the address go when it leaves", async () => {
      const store = createMemoryDraftStore();
      const ref = await store.putAsset("draft", new Blob(["png"]));
      const { result, unmount } = renderHook(() =>
        useAssetPreview(store, asset(ref.id, ref.uri)),
      );

      await waitFor(() => expect(result.current).toBe("blob:preview"));
      unmount();

      expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:preview");
    });
  });

  describe("given an image the store no longer has", () => {
    it("shows nothing", async () => {
      const store = createMemoryDraftStore();
      const { result } = renderHook(() =>
        useAssetPreview(store, asset("gone", "local:gone")),
      );

      await Promise.resolve();

      expect(result.current).toBeUndefined();
      expect(URL.createObjectURL).not.toHaveBeenCalled();
    });
  });
});
