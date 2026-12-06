import { describe, expect, it } from "vitest";

import { toAdminRefusal } from "./toAdminRefusal";

describe("toAdminRefusal()", () => {
  it.each([
    "signed-out",
    "forbidden",
    "google-required",
  ])("takes %s as a refusal", (kind) => {
    expect(toAdminRefusal(kind)).toBe(kind);
  });

  it.each([
    "listed",
    "failed",
    "conflict",
    "not-found",
    "invalid",
  ])("takes any other answer as none (%s)", (kind) => {
    expect(toAdminRefusal(kind)).toBeUndefined();
  });
});
