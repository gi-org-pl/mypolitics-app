import { describe, expect, it } from "vitest";

import { DEFAULT_API_URL } from "@/constants/api";

import { authClient } from "./authClient";

describe("authClient", () => {
  describe("given a build that names no API", () => {
    it("signs in with the accounts of the default API", () => {
      expect(authClient.getGoogleSignInUrl({ language: "pl" })).toBe(
        `${DEFAULT_API_URL}/v1/session/google?language=pl`,
      );
    });
  });
});
