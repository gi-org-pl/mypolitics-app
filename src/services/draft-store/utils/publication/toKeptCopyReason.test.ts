import { describe, expect, it } from "vitest";

import { toKeptCopyReason } from "./toKeptCopyReason";

describe("toKeptCopyReason()", () => {
  describe("given a refusal the author can act on", () => {
    it.each(["signed-out", "forbidden", "not-draft"] as const)(
      "names %s",
      (error) => {
        expect(toKeptCopyReason(error)).toBe(error);
      },
    );
  });

  describe("given any other refusal", () => {
    it.each(["refused", "not-ready", "in-use"] as const)(
      "calls %s refused",
      (error) => {
        expect(toKeptCopyReason(error)).toBe("refused");
      },
    );
  });
});
