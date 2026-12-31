import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  CONSENT_POLICY_VERSION,
  CONSENT_STORAGE_KEY,
} from "@/constants/consent";
import { toAllCategories } from "@/utils/consent/toAllCategories";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";

import { useConsentState } from "./useConsentState";

const NOW = "2026-12-05T10:00:00.000Z";

const storedChoice = (ga4: boolean) => {
  const storage = createMemoryStorage();

  storage.setItem(
    CONSENT_STORAGE_KEY,
    JSON.stringify({
      version: CONSENT_POLICY_VERSION,
      decidedAt: "2026-11-01T10:00:00.000Z",
      categories: { ...toAllCategories(false), ga4 },
    }),
  );

  return storage;
};

describe("useConsentState()", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(NOW));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("given no stored choice", () => {
    it("is undecided once the storage is read, and allows only the necessary", () => {
      const storage = createMemoryStorage();
      const { result } = renderHook(() => useConsentState(storage));

      expect(result.current.state).toEqual({ status: "undecided" });
      expect(result.current.hasConsent("necessary")).toBe(true);
      expect(result.current.hasConsent("ga4")).toBe(false);
    });
  });

  describe("given a stored choice that allows Google Analytics alone", () => {
    it("is decided, allows it and nothing else", () => {
      const storage = storedChoice(true);
      const { result } = renderHook(() => useConsentState(storage));

      expect(result.current.state.status).toBe("decided");
      expect(result.current.hasConsent("ga4")).toBe(true);
      expect(result.current.hasConsent("adsbygoogle")).toBe(false);
    });
  });

  describe("given a choice stored under the longer list of the first version", () => {
    it("allows nothing, asks again, and holds the new answer after a reload", () => {
      const storage = createMemoryStorage();

      storage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          version: CONSENT_POLICY_VERSION,
          decidedAt: "2026-11-01T10:00:00.000Z",
          categories: {
            adsbygoogle: true,
            abgoogle: true,
            ga4: true,
            metapixel: true,
            hotjar: true,
            amplitude: true,
          },
        }),
      );

      const { result } = renderHook(() => useConsentState(storage));

      expect(result.current.state).toEqual({ status: "undecided" });
      expect(result.current.hasConsent("ga4")).toBe(false);

      act(() => result.current.rejectOptional());

      const { result: reloaded } = renderHook(() => useConsentState(storage));

      expect(reloaded.current.state.status).toBe("decided");
    });
  });

  describe("given no storage", () => {
    it("is undecided, and a choice still holds for the page", () => {
      const { result } = renderHook(() => useConsentState(undefined));

      act(() => result.current.acceptAll());

      expect(result.current.hasConsent("ga4")).toBe(true);
    });
  });

  describe("when the person accepts all", () => {
    it("allows every script and stores the choice with the version and the time", () => {
      const storage = createMemoryStorage();
      const { result } = renderHook(() => useConsentState(storage));

      act(() => result.current.acceptAll());

      expect(result.current.hasConsent("adsbygoogle")).toBe(true);
      expect(JSON.parse(storage.getItem(CONSENT_STORAGE_KEY) ?? "")).toEqual({
        version: CONSENT_POLICY_VERSION,
        decidedAt: NOW,
        categories: toAllCategories(true),
      });
    });
  });

  describe("when the person refuses all", () => {
    it("refuses every script and stores that", () => {
      const storage = storedChoice(true);
      const { result } = renderHook(() => useConsentState(storage));

      act(() => result.current.rejectOptional());

      expect(result.current.hasConsent("ga4")).toBe(false);
      expect(
        JSON.parse(storage.getItem(CONSENT_STORAGE_KEY) ?? "").categories,
      ).toEqual(toAllCategories(false));
    });
  });

  describe("when another tab changes the stored choice", () => {
    const changeElsewhere = (key: string | null) =>
      act(() => {
        window.dispatchEvent(new StorageEvent("storage", { key }));
      });

    it("follows a withdrawn consent", () => {
      const storage = storedChoice(true);
      const { result } = renderHook(() => useConsentState(storage));

      storage.setItem(
        CONSENT_STORAGE_KEY,
        storedChoice(false).getItem(CONSENT_STORAGE_KEY) ?? "",
      );
      changeElsewhere("other");
      expect(result.current.hasConsent("ga4")).toBe(true);

      changeElsewhere(CONSENT_STORAGE_KEY);
      expect(result.current.state.status).toBe("decided");
      expect(result.current.hasConsent("ga4")).toBe(false);
    });

    it("asks again after the whole storage was cleared", () => {
      const storage = storedChoice(true);
      const { result } = renderHook(() => useConsentState(storage));

      storage.removeItem(CONSENT_STORAGE_KEY);
      changeElsewhere(null);

      expect(result.current.state).toEqual({ status: "undecided" });
    });
  });

  describe("when the settings are opened and a choice is saved", () => {
    it("closes them again", () => {
      const storage = createMemoryStorage();
      const { result } = renderHook(() => useConsentState(storage));

      act(() => result.current.openSettings());
      expect(result.current.isSettingsOpen).toBe(true);

      act(() => result.current.save({ ...toAllCategories(false), ga4: true }));

      expect(result.current.isSettingsOpen).toBe(false);
      expect(result.current.hasConsent("ga4")).toBe(true);
    });

    it("closes them without a choice when asked to", () => {
      const storage = createMemoryStorage();
      const { result } = renderHook(() => useConsentState(storage));

      act(() => result.current.openSettings());
      act(() => result.current.closeSettings());

      expect(result.current.isSettingsOpen).toBe(false);
      expect(result.current.state).toEqual({ status: "undecided" });
    });
  });
});
