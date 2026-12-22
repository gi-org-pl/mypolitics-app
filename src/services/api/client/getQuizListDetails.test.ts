import { type AxiosAdapter, AxiosError } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { apiClient } from "./apiClient";
import { getQuizListDetails } from "./getQuizListDetails";

const realAdapter = apiClient.defaults.adapter;
const adapter = vi.fn<AxiosAdapter>();

describe("getQuizListDetails()", () => {
  beforeEach(() => {
    adapter.mockReset();
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = realAdapter;
  });

  describe("given a quiz of the API", () => {
    it("reads what the list leaves out", async () => {
      adapter.mockImplementation(
        createApiReply(200, {
          averageFinishTime: 5,
          createdAt: "2026-12-21T10:00:00.000Z",
          orientations: [],
        }),
      );

      await expect(getQuizListDetails("a/b", "pl")).resolves.toEqual({
        averageFinishTime: 5,
        createdAt: "2026-12-21T10:00:00.000Z",
        orientations: [],
      });
      expect(adapter.mock.calls[0][0]).toMatchObject({
        url: "/v1/survey/a%2Fb",
        params: { lang: "pl" },
      });
    });

    it("marks a quiz without a day as read", async () => {
      adapter.mockImplementation(createApiReply(200, {}));

      await expect(getQuizListDetails("a", "pl")).resolves.toEqual({
        createdAt: null,
      });
    });
  });

  describe("given a quiz that is not written in the language", () => {
    it("asks for it once more without one", async () => {
      adapter
        .mockImplementationOnce(createApiReply(400, {}))
        .mockImplementationOnce(createApiReply(200, { averageFinishTime: 5 }));

      await expect(getQuizListDetails("a", "en")).resolves.toMatchObject({
        averageFinishTime: 5,
      });
      expect(adapter.mock.calls[1][0].params).toBeUndefined();
    });
  });

  describe("given a quiz that cannot be read", () => {
    it.each([
      ["no reply", createApiError(AxiosError.ERR_NETWORK)],
      ["refused twice", createApiReply(400, {})],
      ["no quiz", createApiReply(200, "<!doctype html>")],
    ])("gives nothing (%s)", async (_, reply) => {
      adapter.mockImplementation(reply);

      await expect(getQuizListDetails("a", "pl")).resolves.toBeUndefined();
    });
  });
});
