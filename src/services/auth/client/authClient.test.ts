import { describe, expect, it, vi } from "vitest";

import { DEFAULT_API_URL } from "@/constants/api";

import { authClient } from "./authClient";

const { getSession } = vi.hoisted(() => ({
  getSession: vi.fn().mockResolvedValue(null),
}));

vi.mock("./createApiAuthClient", () => ({
  createApiAuthClient: () => ({ getSession }),
}));

describe("authClient", () => {
  describe("given a build that names no API", () => {
    it("signs in with Google at the default API", () => {
      expect(authClient.getGoogleSignInUrl({ language: "pl" })).toBe(
        `${DEFAULT_API_URL}/v1/session/google?language=pl`,
      );
    });
  });

  describe("given its first request", () => {
    it("hands it to the API's client", async () => {
      await expect(authClient.getSession()).resolves.toBeNull();
      expect(getSession).toHaveBeenCalledOnce();
    });
  });
});
