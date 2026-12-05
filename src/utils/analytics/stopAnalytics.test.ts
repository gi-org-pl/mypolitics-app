import { afterEach, describe, expect, it } from "vitest";

import { stopAnalytics } from "./stopAnalytics";

describe("stopAnalytics()", () => {
  afterEach(() => {
    delete window.dataLayer;
    // biome-ignore lint/suspicious/noDocumentCookie: cleaning up after the test.
    document.cookie = "_ga=; Max-Age=0; path=/";
    // biome-ignore lint/suspicious/noDocumentCookie: cleaning up after the test.
    document.cookie = "_gcl_au=; Max-Age=0; path=/";
  });

  describe("given analytics started on the page", () => {
    it("denies every storage and removes the cookies of Google Analytics and of the advertising", () => {
      window.dataLayer = [];
      // biome-ignore lint/suspicious/noDocumentCookie: the cookie the test expects to be removed.
      document.cookie = "_ga=GA1.1.1; path=/";
      // biome-ignore lint/suspicious/noDocumentCookie: the cookie the test expects to be removed.
      document.cookie = "_gcl_au=1.1.1; path=/";

      stopAnalytics();

      expect(
        Array.from(window.dataLayer?.at(-1) as ArrayLike<unknown>),
      ).toEqual([
        "consent",
        "update",
        {
          analytics_storage: "denied",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ]);
      expect(document.cookie).toBe("");
    });
  });

  describe("given analytics never started", () => {
    it("does nothing, and starts no queue", () => {
      stopAnalytics();

      expect(window.dataLayer).toBeUndefined();
    });
  });
});
