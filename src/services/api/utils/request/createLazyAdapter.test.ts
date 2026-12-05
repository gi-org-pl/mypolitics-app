import { type AxiosAdapter, AxiosHeaders } from "axios";
import { describe, expect, it, vi } from "vitest";

import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { createLazyAdapter } from "./createLazyAdapter";

const config = { headers: new AxiosHeaders(), url: "/v1/survey/a" };

describe("createLazyAdapter", () => {
  describe("given no request yet", () => {
    it("loads nothing", () => {
      const load = vi.fn<() => Promise<AxiosAdapter>>();

      createLazyAdapter(load);

      expect(load).not.toHaveBeenCalled();
    });
  });

  describe("given requests", () => {
    it("loads the adapter once, on the first, and hands each to it", async () => {
      const adapter = vi.fn<AxiosAdapter>(createApiReply(200, "reply"));
      const load = vi.fn(async () => adapter);
      const lazy = createLazyAdapter(load);

      const replies = await Promise.all([lazy(config), lazy(config)]);
      await lazy(config);

      expect(load).toHaveBeenCalledOnce();
      expect(adapter).toHaveBeenCalledTimes(3);
      expect(adapter).toHaveBeenCalledWith(config);
      expect(replies.map(({ data }) => data)).toEqual(["reply", "reply"]);
    });
  });

  describe("given a load that fails", () => {
    it("fails the request and loads again on the next", async () => {
      const failure = new Error("chunk not loaded");
      const load = vi
        .fn<() => Promise<AxiosAdapter>>()
        .mockRejectedValueOnce(failure)
        .mockResolvedValue(createApiReply(200, "reply"));
      const lazy = createLazyAdapter(load);

      await expect(lazy(config)).rejects.toBe(failure);
      await expect(lazy(config)).resolves.toMatchObject({ data: "reply" });
      expect(load).toHaveBeenCalledTimes(2);
    });
  });
});
