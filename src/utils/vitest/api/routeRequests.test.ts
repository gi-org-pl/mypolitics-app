import { AxiosHeaders, type InternalAxiosRequestConfig } from "axios";
import { describe, expect, it } from "vitest";

import { createApiReply } from "./createApiReply";
import { routeRequests } from "./routeRequests";

const request = (method: string, url: string): InternalAxiosRequestConfig => ({
  headers: new AxiosHeaders(),
  method,
  url,
});

describe("routeRequests()", () => {
  const adapter = routeRequests({
    "GET /v1/account/me": createApiReply(200, { id: "a" }),
    "DELETE /v1/session": createApiReply(204),
  });

  describe("given a request of a route", () => {
    it("answers with the adapter of its method and path", async () => {
      await expect(
        adapter(request("get", "/v1/account/me")),
      ).resolves.toMatchObject({ status: 200, data: { id: "a" } });
      await expect(
        adapter(request("delete", "/v1/session")),
      ).resolves.toMatchObject({ status: 204 });
    });
  });

  describe("given a path with another method", () => {
    it("answers 404", async () => {
      await expect(
        adapter(request("post", "/v1/account/me")),
      ).resolves.toMatchObject({ status: 404 });
    });
  });
});
