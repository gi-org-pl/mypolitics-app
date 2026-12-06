import type { AxiosAdapter } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { apiClient } from "@/services/api/client/apiClient";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { getQuizResultCount } from "./getQuizResultCount";

const adapter = vi.fn<AxiosAdapter>();
const defaultAdapter = apiClient.defaults.adapter;

describe("getQuizResultCount()", () => {
  beforeEach(() => {
    adapter.mockReset();
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = defaultAdapter;
  });

  describe("given the statistics of the quiz", () => {
    it("asks for them by the quiz's identifier", async () => {
      adapter.mockImplementationOnce(createApiReply(200, { total: 0 }));

      await getQuizResultCount("a/1");

      expect(adapter.mock.calls[0][0].url).toBe("/v1/survey/a%2F1/stats");
    });

    it("is the count of all results", async () => {
      adapter.mockImplementationOnce(
        createApiReply(200, {
          total: 1240,
          last: { hour: 0, day: 3, week: 20, month: 90 },
        }),
      );

      await expect(getQuizResultCount("a1")).resolves.toBe(1240);
    });
  });

  describe("given no usable answer", () => {
    it.each([
      ["a failure", createApiReply(500)],
      ["no connection", createApiError("ERR_NETWORK")],
      ["a count that is not one", createApiReply(200, { total: -1 })],
    ])("is nothing on %s", async (_, reply) => {
      adapter.mockImplementationOnce(reply);

      await expect(getQuizResultCount("a1")).resolves.toBeUndefined();
    });
  });
});
