import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { drawAvatarStyle05 } from "@/utils/avatar/drawing/drawAvatarStyle05";
import * as loader from "@/utils/avatar/drawing/loadAvatarDrawing";

import { useAvatarDrawing } from "./useAvatarDrawing";

const EMBLEM: AvatarConfig = {
  style: "05",
  symbol: "train",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

describe("useAvatarDrawing()", () => {
  describe("given an avatar and its colour", () => {
    it("gives the disc at once and the drawing as an image address once it is loaded", async () => {
      const { result } = renderHook(() => useAvatarDrawing(EMBLEM, "#945BA4"));

      expect(result.current.disc).toBe("#945BA4");
      await waitFor(() => expect(result.current.source).toBeDefined());
      expect(result.current.source).toBe(
        `data:image/svg+xml,${encodeURIComponent(drawAvatarStyle05(EMBLEM, "#945BA4"))}`,
      );
    });
  });

  describe("given a drawing that is ready, on a page opened inside the app", () => {
    it("gives it in the first render, never the disc alone", async () => {
      await loader.loadAvatarDrawing(EMBLEM, "#945BA4");

      const sources: (string | undefined)[] = [];

      renderHook(() => {
        sources.push(useAvatarDrawing(EMBLEM, "#945BA4").source);
      });

      expect(sources.length).toBeGreaterThan(0);
      expect(sources).not.toContain(undefined);
    });
  });

  describe("given no colour", () => {
    it("gives the palette's dark grey", () => {
      const { result } = renderHook(() => useAvatarDrawing(EMBLEM));

      expect(result.current.disc).toBe("#324C52");
    });
  });

  describe("when unmounted while the drawing loads", () => {
    it("lets the drawing finish without updating", async () => {
      const config: AvatarConfig = { ...EMBLEM, style: "04" };
      const { result, unmount } = renderHook(() =>
        useAvatarDrawing(config, "#E54C3C"),
      );

      expect(result.current.source).toBeUndefined();
      unmount();

      const { result: again } = renderHook(() =>
        useAvatarDrawing(config, "#E54C3C"),
      );

      await waitFor(() => expect(again.current.source).toBeDefined());
    });
  });

  describe("when the drawing fails to load", () => {
    it("leaves the disc alone, without an unhandled failure", async () => {
      const failure = Promise.reject(new Error("The chunk did not load."));
      const load = vi
        .spyOn(loader, "loadAvatarDrawing")
        .mockReturnValue(failure);
      const { result } = renderHook(() => useAvatarDrawing(EMBLEM, "#2E8A52"));

      await expect(failure).rejects.toThrow();
      expect(load).toHaveBeenCalled();
      expect(result.current).toEqual({ disc: "#2E8A52", source: undefined });
      load.mockRestore();
    });
  });
});
