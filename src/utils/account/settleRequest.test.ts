import { describe, expect, it } from "vitest";

import { settleRequest } from "./settleRequest";

describe("settleRequest", () => {
  describe("given a call that answers", () => {
    it("gives its answer", async () => {
      await expect(
        settleRequest(async () => ({ kind: "done" })),
      ).resolves.toEqual({
        kind: "done",
      });
    });
  });

  describe("given a call that rejects", () => {
    it("gives a failed request", async () => {
      await expect(
        settleRequest(() => Promise.reject(new Error("offline"))),
      ).resolves.toEqual({ kind: "failed" });
    });
  });
});
