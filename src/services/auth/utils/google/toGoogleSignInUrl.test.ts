import { describe, expect, it } from "vitest";

import { toGoogleSignInUrl } from "./toGoogleSignInUrl";

const BASE_URL = "https://api.mypolitics.test/api";

describe("toGoogleSignInUrl()", () => {
  describe("given only the language", () => {
    it("asks for a sign-in that creates no account", () => {
      expect(toGoogleSignInUrl(BASE_URL, { language: "pl" })).toBe(
        "https://api.mypolitics.test/api/v1/session/google?language=pl",
      );
    });
  });

  describe("given the terms and the declaration of age", () => {
    it("sends both, so a new account can be created", () => {
      const url = new URL(
        toGoogleSignInUrl(BASE_URL, {
          language: "en",
          termsVersion: "2026-10-01",
          isAtLeast16: true,
        }),
      );

      expect(Object.fromEntries(url.searchParams)).toEqual({
        language: "en",
        termsVersion: "2026-10-01",
        isAtLeast16: "true",
      });
    });
  });

  describe("given a base address that ends with a slash", () => {
    it("does not double the slash", () => {
      expect(toGoogleSignInUrl(`${BASE_URL}/`, { language: "pl" })).toBe(
        "https://api.mypolitics.test/api/v1/session/google?language=pl",
      );
    });
  });
});
