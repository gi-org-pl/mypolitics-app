import { describe, expect, it } from "vitest";

import { API_TIMEOUT_MS } from "@/constants/api";

import { createAccountHttpClient } from "./createAccountHttpClient";

describe("createAccountHttpClient()", () => {
  describe("given a base address", () => {
    it("sends the browser's cookies, with the API's time limit", () => {
      const http = createAccountHttpClient("https://api.mypolitics.test/api");

      expect(http.defaults).toMatchObject({
        baseURL: "https://api.mypolitics.test/api",
        timeout: API_TIMEOUT_MS,
        withCredentials: true,
      });
    });
  });

  describe("given a time limit", () => {
    it("uses it", () => {
      expect(
        createAccountHttpClient("https://api.mypolitics.test/api", 5000)
          .defaults.timeout,
      ).toBe(5000);
    });
  });
});
