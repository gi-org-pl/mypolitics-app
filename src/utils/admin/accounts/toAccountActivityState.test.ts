import { describe, expect, it } from "vitest";

import { toAccountActivityState } from "./toAccountActivityState";

describe("toAccountActivityState()", () => {
  describe("given a page", () => {
    it("is ready with it", () => {
      const page = { items: ["a"], page: 1, totalPages: 1 };

      expect(toAccountActivityState({ kind: "listed", page })).toEqual({
        kind: "ready",
        page,
      });
    });
  });

  describe("given a refusal that closes the panel", () => {
    it("fails naming it", () => {
      expect(toAccountActivityState({ kind: "forbidden" })).toEqual({
        kind: "failed",
        refusal: "forbidden",
      });
    });
  });

  describe("given any other failure", () => {
    it("fails without a refusal", () => {
      expect(toAccountActivityState({ kind: "failed" })).toEqual({
        kind: "failed",
        refusal: undefined,
      });
    });
  });
});
