import { afterEach, describe, expect, it, vi } from "vitest";

import { TURNSTILE_SCRIPT_URL } from "@/constants/auth";
import type { TurnstileApi } from "@/types/auth";

const API: TurnstileApi = { render: vi.fn(), reset: vi.fn(), remove: vi.fn() };

const scripts = () =>
  [...document.head.querySelectorAll("script")].filter(
    (script) => script.src === TURNSTILE_SCRIPT_URL,
  );

// Each test gets the module fresh, as a page would.
const importLoad = async () => {
  vi.resetModules();
  return (await import("./loadTurnstile")).loadTurnstile;
};

describe("loadTurnstile", () => {
  afterEach(() => {
    for (const script of scripts()) script.remove();
    Reflect.deleteProperty(window, "turnstile");
  });

  describe("given the API is already on the page", () => {
    it("gives it at once, without a script", async () => {
      Object.assign(window, { turnstile: API });
      const loadTurnstile = await importLoad();

      await expect(loadTurnstile()).resolves.toBe(API);
      expect(scripts()).toHaveLength(0);
    });
  });

  describe("given the script loads", () => {
    it("adds it once and gives the API", async () => {
      const loadTurnstile = await importLoad();

      const first = loadTurnstile();
      const second = loadTurnstile();
      expect(scripts()).toHaveLength(1);

      Object.assign(window, { turnstile: API });
      scripts()[0].dispatchEvent(new Event("load"));

      await expect(first).resolves.toBe(API);
      await expect(second).resolves.toBe(API);
    });
  });

  describe("given the script loads without the API", () => {
    it("fails", async () => {
      const loadTurnstile = await importLoad();

      const loading = loadTurnstile();
      scripts()[0].dispatchEvent(new Event("load"));

      await expect(loading).rejects.toThrow("Turnstile did not start");
    });
  });

  describe("given the script cannot be loaded", () => {
    it("fails and tries again on the next call", async () => {
      const loadTurnstile = await importLoad();

      const loading = loadTurnstile();
      scripts()[0].dispatchEvent(new Event("error"));

      await expect(loading).rejects.toThrow("Turnstile could not be loaded");
      expect(scripts()).toHaveLength(0);

      void loadTurnstile().catch(() => undefined);
      expect(scripts()).toHaveLength(1);
    });
  });
});
