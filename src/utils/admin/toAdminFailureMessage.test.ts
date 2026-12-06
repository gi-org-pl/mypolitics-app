import { describe, expect, it } from "vitest";

import type { AdminFailure } from "@/types/admin";

import { toAdminFailureMessage } from "./toAdminFailureMessage";

describe("toAdminFailureMessage()", () => {
  it.each<[AdminFailure, string]>([
    [{ kind: "signed-out" }, "Sesja wygasła. Zaloguj się ponownie."],
    [{ kind: "google-required" }, "Zaloguj się przez Google, aby to zrobić."],
    [{ kind: "forbidden" }, "Nie masz uprawnień do tego kroku."],
    [{ kind: "not-found" }, "Tego już nie ma. Odśwież stronę."],
    [{ kind: "conflict" }, "Coś zmieniło się w międzyczasie. Odśwież stronę."],
    [{ kind: "invalid", fields: [] }, "Sprawdź pola i spróbuj ponownie."],
    [{ kind: "failed" }, "Nie udało się. Spróbuj ponownie."],
  ])("words %o", (failure, text) => {
    expect(toAdminFailureMessage(failure).message).toBe(text);
  });
});
