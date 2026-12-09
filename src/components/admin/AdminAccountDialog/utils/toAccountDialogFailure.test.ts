import { describe, expect, it } from "vitest";

import type { AdminFailure } from "@/types/admin";

import { toAccountDialogFailure } from "./toAccountDialogFailure";

describe("toAccountDialogFailure()", () => {
  describe("given a refusal the panel knows", () => {
    it("says it in its own words", () => {
      expect(
        toAccountDialogFailure({
          kind: "conflict",
          message: "At least one admin account must remain.",
        }).message,
      ).toBe("Musi zostać co najmniej jeden aktywny administrator.");
    });
  });

  it.each<[AdminFailure, string]>([
    [{ kind: "conflict" }, "Coś zmieniło się w międzyczasie. Odśwież stronę."],
    [{ kind: "failed" }, "Nie udało się. Spróbuj ponownie."],
  ])("words any other failure %o as the panel does", (failure, text) => {
    expect(toAccountDialogFailure(failure).message).toBe(text);
  });
});
