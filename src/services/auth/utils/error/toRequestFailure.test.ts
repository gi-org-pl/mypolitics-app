import { describe, expect, it } from "vitest";

import type { AccountFailure } from "@/types/auth";

import { toRequestFailure } from "./toRequestFailure";

describe("toRequestFailure()", () => {
  describe("given too many requests", () => {
    it("is rate limited, with the wait the API named", () => {
      expect(
        toRequestFailure({
          kind: "reply",
          status: 429,
          retryAfterSeconds: 60,
          invalidFields: [],
        }),
      ).toEqual({ kind: "rate-limited", retryAfterSeconds: 60 });
    });
  });

  describe("given any other failure", () => {
    it.each<AccountFailure>([
      { kind: "reply", status: 500, invalidFields: [] },
      { kind: "reply", status: 404, invalidFields: [] },
      { kind: "no-reply" },
    ])("fails for %j", (failure) => {
      expect(toRequestFailure(failure)).toEqual({ kind: "failed" });
    });
  });
});
