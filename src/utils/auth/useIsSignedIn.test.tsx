import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it } from "vitest";

import type { AuthSession } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";

import { AuthSessionContext } from "./authSessionContext";
import { useIsSignedIn } from "./useIsSignedIn";

const renderWith = (session: AuthSession) =>
  renderHook(() => useIsSignedIn(), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <AuthSessionContext value={createSessionValue({ session })}>
        {children}
      </AuthSessionContext>
    ),
  });

describe("useIsSignedIn()", () => {
  describe("given a signed-in creator", () => {
    it("is true", () => {
      expect(
        renderWith({ status: "signed-in", account: createAuthAccount() }).result
          .current,
      ).toBe(true);
    });
  });

  describe("given an admin's Google session", () => {
    it("is true", () => {
      expect(
        renderWith({
          status: "signed-in",
          account: createAuthAccount({
            roles: ["ADMIN"],
            signedInWith: "google",
          }),
        }).result.current,
      ).toBe(true);
    });
  });

  describe.each([{ status: "signed-out" }, { status: "unknown" }] as const)(
    "given a session $status",
    (session) => {
      it("is false", () => {
        expect(renderWith(session).result.current).toBe(false);
      });
    },
  );

  describe("outside the session's provider", () => {
    it("is false", () => {
      expect(renderHook(() => useIsSignedIn()).result.current).toBe(false);
    });
  });
});
