import { afterEach, describe, expect, it, vi } from "vitest";

import {
  TURNSTILE_SCRIPT_TIMEOUT_MS,
  TURNSTILE_SCRIPT_URL,
} from "@/constants/auth";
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
    vi.useRealTimers();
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

  describe("given the script does not answer in time", () => {
    // The first call, given up at the limit, and its script.
    const giveUpFirst = async () => {
      vi.useFakeTimers();
      const loadTurnstile = await importLoad();
      const outcome = vi.fn();
      loadTurnstile().then(
        () => outcome("loaded"),
        (error: Error) => outcome(error.message),
      );
      const [script] = scripts();

      await vi.advanceTimersByTimeAsync(TURNSTILE_SCRIPT_TIMEOUT_MS - 1);
      expect(outcome).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(1);

      return { loadTurnstile, outcome, script };
    };

    it("fails like one that cannot be loaded and tries again on the next call", async () => {
      const { loadTurnstile, outcome } = await giveUpFirst();

      expect(outcome).toHaveBeenCalledWith("Turnstile could not be loaded");
      expect(scripts()).toHaveLength(0);

      void loadTurnstile().catch(() => undefined);
      expect(scripts()).toHaveLength(1);
    });

    it("gives the API of a late script to the next call, without another script", async () => {
      const { loadTurnstile, outcome, script } = await giveUpFirst();

      Object.assign(window, { turnstile: API });
      script.dispatchEvent(new Event("load"));

      await expect(loadTurnstile()).resolves.toBe(API);
      expect(scripts()).toHaveLength(0);
      expect(outcome).toHaveBeenCalledTimes(1);
    });

    it.each(["load", "error"])(
      "keeps the second try when the first script ends late with %s",
      async (event) => {
        const { loadTurnstile, script } = await giveUpFirst();
        const second = loadTurnstile();

        script.dispatchEvent(new Event(event));
        const third = loadTurnstile();
        expect(scripts()).toHaveLength(1);

        Object.assign(window, { turnstile: API });
        scripts()[0].dispatchEvent(new Event("load"));

        await expect(second).resolves.toBe(API);
        await expect(third).resolves.toBe(API);
      },
    );
  });

  describe("given the script loaded in time", () => {
    it("leaves no time limit behind", async () => {
      vi.useFakeTimers();
      const loadTurnstile = await importLoad();

      const loading = loadTurnstile();
      Object.assign(window, { turnstile: API });
      scripts()[0].dispatchEvent(new Event("load"));

      await expect(loading).resolves.toBe(API);
      expect(vi.getTimerCount()).toBe(0);
    });
  });
});
