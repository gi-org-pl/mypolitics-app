import { describe, expect, it } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { Account, AuthSession } from "@/types/auth";

import { canSetQuizImages } from "./canSetQuizImages";

const signedInWith = (
  roles: Account["roles"],
  method: Account["signedInWith"] = "google",
): AuthSession => ({
  status: "signed-in",
  account: { ...ACCOUNT, roles, signedInWith: method },
});

describe("canSetQuizImages()", () => {
  it.each<[Account["roles"]]>([[["ADMIN"]], [["CREATOR", "ADMIN"]]])(
    "lets an account with the roles %j",
    (roles) => {
      expect(canSetQuizImages(signedInWith(roles))).toBe(true);
    },
  );

  it.each<[Account["roles"]]>([[[]], [["CREATOR"]], [["CREATOR", "REVIEWER"]]])(
    "keeps it from an account with the roles %j",
    (roles) => {
      expect(canSetQuizImages(signedInWith(roles))).toBe(false);
    },
  );

  it("keeps it from an admin signed in with a password", () => {
    expect(
      canSetQuizImages(signedInWith(["CREATOR", "ADMIN"], "password")),
    ).toBe(false);
  });

  it.each<[AuthSession]>([[{ status: "unknown" }], [{ status: "signed-out" }]])(
    "keeps it from a session that is %j",
    (session) => {
      expect(canSetQuizImages(session)).toBe(false);
    },
  );
});
