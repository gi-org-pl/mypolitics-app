import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";

import type { Account, AuthSession } from "@/types/auth";
import type { QuizDraftStore } from "@/types/draft-store";
import type { QuizDraftStatus } from "@/types/quiz-draft";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";

import { useModerationPath } from "./useModerationPath";

const ADMIN = createAuthAccount({ roles: ["CREATOR", "ADMIN"] });

const storeWith = (surveyId?: string) => ({
  readPublication: vi.fn<NonNullable<QuizDraftStore["readPublication"]>>(
    async () =>
      surveyId === undefined
        ? undefined
        : { surveyId, isPublic: false, status: "in_review" },
  ),
});

const render = (
  store: Pick<QuizDraftStore, "readPublication">,
  status: QuizDraftStatus,
  account?: Account,
  withSession = true,
  draftId = "d1",
) => {
  const session: AuthSession = account
    ? { status: "signed-in", account }
    : ({ status: "signed-out" } as AuthSession);

  return renderHook(({ id }) => useModerationPath(store, id, status), {
    initialProps: { id: draftId },
    wrapper: ({ children }: { children: ReactNode }) =>
      withSession ? (
        <AuthSessionContext value={createSessionValue({ session })}>
          {children}
        </AuthSessionContext>
      ) : (
        children
      ),
  });
};

describe("useModerationPath()", () => {
  describe("given an admin session and a draft waiting for review", () => {
    it("gives the quiz's page in the moderation panel", async () => {
      const store = storeWith("s1");
      const { result } = render(store, "in_review", ADMIN);

      await waitFor(() => expect(result.current).toBe("/admin/quizzes/s1"));
      expect(store.readPublication).toHaveBeenCalledWith("d1");
    });

    it("never gives the page read for another draft", async () => {
      let answer: (surveyId: string) => void = () => undefined;
      const store = {
        readPublication: vi.fn(
          (id: string) =>
            new Promise<{
              surveyId: string;
              isPublic: boolean;
              status: "in_review";
            }>((resolve) => {
              if (id === "d1")
                resolve({
                  surveyId: "s1",
                  isPublic: false,
                  status: "in_review",
                });
              else
                answer = (surveyId) =>
                  resolve({ surveyId, isPublic: false, status: "in_review" });
            }),
        ),
      };
      const { result, rerender } = render(store, "in_review", ADMIN);

      await waitFor(() => expect(result.current).toBe("/admin/quizzes/s1"));
      rerender({ id: "d2" });

      expect(result.current).toBeUndefined();
      answer("s2");
      await waitFor(() => expect(result.current).toBe("/admin/quizzes/s2"));
    });

    it("gives nothing while the store knows no copy", async () => {
      const store = storeWith();
      const { result } = render(store, "in_review", ADMIN);

      await waitFor(() => expect(store.readPublication).toHaveBeenCalled());
      expect(result.current).toBeUndefined();
    });

    it("gives nothing when the link cannot be read", async () => {
      const store = {
        readPublication: vi.fn(async () => {
          throw new Error("storage");
        }),
      };
      const { result } = render(store, "in_review", ADMIN);

      await waitFor(() => expect(store.readPublication).toHaveBeenCalled());
      expect(result.current).toBeUndefined();
    });

    it("gives nothing for a store that does not talk to the API", () => {
      const { result } = render({}, "in_review", ADMIN);

      expect(result.current).toBeUndefined();
    });
  });

  describe("given an admin session and a quiz it published", () => {
    it("gives the quiz's page in the moderation panel", async () => {
      const { result } = render(storeWith("v2"), "approved", ADMIN);

      await waitFor(() => expect(result.current).toBe("/admin/quizzes/v2"));
    });
  });

  describe.each([
    ["a draft", "draft", ADMIN, true],
    ["a creator's draft in review", "in_review", createAuthAccount(), true],
    [
      "an admin in a password session",
      "in_review",
      createAuthAccount({ roles: ["ADMIN"], signedInWith: "password" }),
      true,
    ],
    ["no session", "in_review", undefined, true],
    ["no session provider", "in_review", ADMIN, false],
  ] as const)("given %s", (_, status, account, withSession) => {
    it("reads nothing and gives nothing", () => {
      const store = storeWith("s1");
      const { result } = render(store, status, account, withSession);

      expect(store.readPublication).not.toHaveBeenCalled();
      expect(result.current).toBeUndefined();
    });
  });
});
