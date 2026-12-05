import { afterEach, describe, expect, it } from "vitest";

import {
  AD_COOKIE_PATTERN,
  ANALYTICS_COOKIE_PATTERN,
} from "@/constants/analytics";

import { clearCookies } from "./clearCookies";

// The cookies of the document by name, in no particular order: browsers do
// not keep the order in which cookies were set or removed.
const readCookies = () => document.cookie.split("; ").filter(Boolean).sort();

const setCookie = (pair: string) => {
  // biome-ignore lint/suspicious/noDocumentCookie: the test sets the cookies it then expects to be removed.
  document.cookie = `${pair}; path=/`;
};

describe("clearCookies()", () => {
  afterEach(() => {
    for (const name of [
      "_ga",
      "_ga_ABC123",
      "_gid",
      "_gcl_au",
      "_gac_UA1",
      "theme",
    ]) {
      // biome-ignore lint/suspicious/noDocumentCookie: cleaning up after the test.
      document.cookie = `${name}=; Max-Age=0; path=/`;
    }
  });

  describe("given the cookies of Google Analytics and another one", () => {
    it("removes those of Google Analytics and keeps the other", () => {
      setCookie("_ga=GA1.1.1");
      setCookie("_ga_ABC123=GS1.1.1");
      setCookie("_gid=GA1.1.2");
      setCookie("_gcl_au=1.1.1");
      setCookie("theme=dark");

      clearCookies(ANALYTICS_COOKIE_PATTERN);

      expect(readCookies()).toEqual(["_gcl_au=1.1.1", "theme=dark"]);
    });
  });

  describe("given the cookies of Google's advertising and another one", () => {
    it("removes those of the advertising and keeps the others", () => {
      setCookie("_gcl_au=1.1.1");
      setCookie("_gac_UA1=1.1.1");
      setCookie("_ga=GA1.1.1");
      setCookie("theme=dark");

      clearCookies(AD_COOKIE_PATTERN);

      expect(readCookies()).toEqual(["_ga=GA1.1.1", "theme=dark"]);
    });
  });

  describe("given no cookies", () => {
    it("does nothing", () => {
      expect(() => clearCookies(ANALYTICS_COOKIE_PATTERN)).not.toThrow();
      expect(document.cookie).toBe("");
    });
  });
});
