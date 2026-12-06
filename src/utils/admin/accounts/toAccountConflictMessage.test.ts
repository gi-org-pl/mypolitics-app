import { describe, expect, it } from "vitest";

import type { AdminFailure } from "@/types/admin";

import { toAccountConflictMessage } from "./toAccountConflictMessage";

describe("toAccountConflictMessage()", () => {
  it.each<[string, string]>([
    [
      "You cannot suspend your own account.",
      "Nie możesz zawiesić własnego konta.",
    ],
    [
      "At least one admin account must remain.",
      "Musi zostać co najmniej jeden aktywny administrator.",
    ],
    [
      "You cannot reset two-factor authentication on your own account.",
      "Nie możesz wyłączyć logowania dwuetapowego na własnym koncie.",
    ],
    [
      "Two-factor authentication is not enabled.",
      "Logowanie dwuetapowe jest już wyłączone.",
    ],
  ])("words the refusal %j in Polish", (message, text) => {
    expect(
      toAccountConflictMessage({ kind: "conflict", message })?.message,
    ).toBe(text);
  });

  it.each<AdminFailure>([
    {
      kind: "conflict",
      message: "Status change failed due to concurrent modification.",
    },
    { kind: "conflict", message: "toString" },
    { kind: "conflict" },
    { kind: "failed" },
  ])("has no words for %o", (failure) => {
    expect(toAccountConflictMessage(failure)).toBeUndefined();
  });
});
