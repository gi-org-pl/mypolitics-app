import { describe, expect, it } from "vitest";

import type { Account } from "@/types/auth";

import { hasAdminSession } from "./hasAdminSession";

describe("hasAdminSession()", () => {
  it.each<[Account["roles"], Account["signedInWith"], boolean]>([
    [["ADMIN"], "google", true],
    [["CREATOR", "ADMIN"], "google", true],
    [["CREATOR", "ADMIN"], "password", false],
    [["ADMIN"], "password", false],
    [["CREATOR"], "google", false],
    [[], "google", false],
  ])("given the roles %j in a %s session answers %s", (roles, method, want) => {
    expect(hasAdminSession({ roles, signedInWith: method })).toBe(want);
  });
});
