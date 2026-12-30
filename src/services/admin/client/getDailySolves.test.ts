import type { AxiosAdapter } from "axios";
import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

import { apiClient } from "@/services/api/client/apiClient";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { getDailySolves } from "./getDailySolves";

const adapter = vi.fn<AxiosAdapter>();
const defaultAdapter = apiClient.defaults.adapter;

describe("getDailySolves()", () => {
  beforeEach(() => {
    adapter.mockReset();
    apiClient.defaults.adapter = adapter;
  });

  afterAll(() => {
    apiClient.defaults.adapter = defaultAdapter;
  });

  it("reads the days of every quiz", async () => {
    adapter.mockImplementationOnce(
      createApiReply(200, { to: "2026-12-30T10:00:00.000Z", series: [] }),
    );

    await expect(getDailySolves()).resolves.toEqual({
      kind: "read",
      report: { to: "2026-12-30T10:00:00.000Z", series: [] },
    });
    expect(adapter.mock.calls[0][0].url).toBe("/v1/survey/stats/daily");
  });

  it.each([
    ["a failure", createApiReply(500)],
    ["no connection", createApiError("ERR_NETWORK")],
    ["an answer it cannot read", createApiReply(200, { series: "none" })],
  ])("fails on %s", async (_, reply) => {
    adapter.mockImplementationOnce(reply);

    await expect(getDailySolves()).resolves.toEqual({ kind: "failed" });
  });
});
