import { afterEach, describe, expect, it } from "vitest";

import { gtag } from "./gtag";

describe("gtag()", () => {
  afterEach(() => {
    delete window.dataLayer;
  });

  describe("given no queue yet", () => {
    it("starts one and puts the command on it as an arguments object", () => {
      gtag("consent", "default", { analytics_storage: "denied" });

      const [command] = window.dataLayer ?? [];

      expect(Object.prototype.toString.call(command)).toBe(
        "[object Arguments]",
      );
      expect(Array.from(command as ArrayLike<unknown>)).toEqual([
        "consent",
        "default",
        { analytics_storage: "denied" },
      ]);
    });
  });

  describe("given a queue", () => {
    it("adds to it", () => {
      window.dataLayer = [{ event: "earlier" }];

      gtag("consent", "update", { analytics_storage: "granted" });

      expect(window.dataLayer).toHaveLength(2);
    });
  });
});
