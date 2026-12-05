import { afterEach, describe, expect, it } from "vitest";

import { clearAnalyticsCookies } from "./clearAnalyticsCookies";

const setCookie = (pair: string) => {
  // biome-ignore lint/suspicious/noDocumentCookie: the test sets the cookies it then expects to be removed.
  document.cookie = `${pair}; path=/`;
};

describe("clearAnalyticsCookies()", () => {
  afterEach(() => {
    for (const name of ["_ga", "_ga_ABC123", "_gid", "theme"]) {
      // biome-ignore lint/suspicious/noDocumentCookie: cleaning up after the test.
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  });

  describe("given the cookies of Google Analytics and another one", () => {
    it("removes those of Google Analytics and keeps the other", () => {
      setCookie("_ga=GA1.1.1");
      setCookie("_ga_ABC123=GS1.1.1");
      setCookie("_gid=GA1.1.2");
      setCookie("theme=dark");

      clearAnalyticsCookies();

      expect(document.cookie).toBe("theme=dark");
    });
  });

  describe("given no cookies", () => {
    it("does nothing", () => {
      expect(() => clearAnalyticsCookies()).not.toThrow();
      expect(document.cookie).toBe("");
    });
  });
});
