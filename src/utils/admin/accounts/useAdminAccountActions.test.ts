import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { changeAccountStatus } from "@/services/admin/client/changeAccountStatus";
import { resetAccountMfa } from "@/services/admin/client/resetAccountMfa";
import type {
  AccountMfaResetOutcome,
  AccountStatusOutcome,
  AdminAccount,
} from "@/types/admin";

import {
  type AdminAccountRequests,
  useAdminAccountActions,
} from "./useAdminAccountActions";

vi.mock("@/services/admin/client/changeAccountStatus");
vi.mock("@/services/admin/client/resetAccountMfa");

// A fictional account.
const ACCOUNT: AdminAccount = {
  id: "a1",
  email: "jan.kowalski@example.com",
  name: "Jan Kowalski",
  roles: ["CREATOR"],
  status: "ACTIVE",
  emailVerified: true,
  mfaEnabled: true,
  createdAt: "2026-10-12",
};

const setup = (requests: Partial<AdminAccountRequests> = {}) => {
  const handlers = { onChanged: vi.fn(), onReset: vi.fn(), onStale: vi.fn() };
  const changeStatus = vi.fn<AdminAccountRequests["changeStatus"]>(
    async (_, status) => ({ kind: "changed", account: { ...ACCOUNT, status } }),
  );
  const resetMfa = vi.fn<AdminAccountRequests["resetMfa"]>(async () => ({
    kind: "reset",
  }));
  const hook = renderHook(() =>
    useAdminAccountActions({
      accountId: "a1",
      ...handlers,
      requests: { changeStatus, resetMfa, ...requests },
    }),
  );

  return { ...hook, ...handlers, changeStatus, resetMfa };
};

describe("useAdminAccountActions()", () => {
  describe.each([
    ["suspend", "SUSPENDED"],
    ["reinstate", "ACTIVE"],
  ] as const)("when the %s step is confirmed", (step, status) => {
    it("asks for the status with the trimmed reason, closes the dialog, says it is done and puts the account in place", async () => {
      const { result, changeStatus, onChanged } = setup();

      act(() => result.current.open(step));
      await act(() => result.current.confirm(step, "  Powód.  "));

      expect(changeStatus).toHaveBeenCalledWith("a1", status, "Powód.");
      expect(onChanged).toHaveBeenCalledWith({ ...ACCOUNT, status });
      expect(result.current.dialog).toBeUndefined();
      expect(result.current.notice).toBe(step);
      expect(result.current.isSending).toBe(false);
    });
  });

  describe("when the two-step reset is confirmed", () => {
    it("asks for it with the reason, closes the dialog and has the account read again", async () => {
      const { result, resetMfa, onReset, onChanged } = setup();

      act(() => result.current.open("mfa-reset"));
      await act(() => result.current.confirm("mfa-reset", "Zgubiony telefon."));

      expect(resetMfa).toHaveBeenCalledWith("a1", "Zgubiony telefon.");
      expect(onReset).toHaveBeenCalledTimes(1);
      expect(onChanged).not.toHaveBeenCalled();
      expect(result.current.dialog).toBeUndefined();
      expect(result.current.notice).toBe("mfa-reset");
    });
  });

  describe("while the request runs", () => {
    it("keeps the dialog open and sending", async () => {
      let answer: () => void = () => undefined;
      const { result } = setup({
        changeStatus: () =>
          new Promise((resolve) => {
            answer = () => resolve({ kind: "changed", account: ACCOUNT });
          }),
      });

      act(() => result.current.open("suspend"));

      let sent: Promise<void> = Promise.resolve();

      act(() => {
        sent = result.current.confirm("suspend", "Powód.");
      });

      expect(result.current.dialog).toBe("suspend");
      expect(result.current.isSending).toBe(true);

      await act(async () => {
        answer();
        await sent;
      });

      expect(result.current.dialog).toBeUndefined();
    });
  });

  describe("given the last active admin", () => {
    it("keeps the dialog open with the refusal", async () => {
      const failure = {
        kind: "conflict",
        message: "At least one admin account must remain.",
      } as const;
      const { result, onStale, onChanged } = setup({
        changeStatus: async () => failure,
      });

      act(() => result.current.open("suspend"));
      await act(() => result.current.confirm("suspend", "Powód."));

      expect(result.current.dialog).toBe("suspend");
      expect(result.current.failure).toEqual(failure);
      expect(onStale).not.toHaveBeenCalled();
      expect(onChanged).not.toHaveBeenCalled();
    });
  });

  describe("given two-step sign-in is off already", () => {
    it("keeps the dialog open with the refusal and has the account read again", async () => {
      const { result, onStale } = setup({
        resetMfa: async () => ({
          kind: "conflict",
          message: "Two-factor authentication is not enabled.",
        }),
      });

      act(() => result.current.open("mfa-reset"));
      await act(() => result.current.confirm("mfa-reset", "Powód."));

      expect(result.current.dialog).toBe("mfa-reset");
      expect(result.current.failure?.kind).toBe("conflict");
      expect(onStale).toHaveBeenCalledTimes(1);
    });
  });

  describe("given the account changed meanwhile", () => {
    it("closes the dialog, says so and has the account read again", async () => {
      const { result, onStale } = setup({
        changeStatus: async () => ({
          kind: "conflict",
          message: "Status change failed due to concurrent modification.",
        }),
      });

      act(() => result.current.open("reinstate"));
      await act(() => result.current.confirm("reinstate", "Wyjaśnione."));

      expect(result.current.dialog).toBeUndefined();
      expect(result.current.notice).toBe("conflict");
      expect(onStale).toHaveBeenCalledTimes(1);
    });
  });

  describe("given another failure", () => {
    it("keeps the dialog open with the failure, until it is opened anew", async () => {
      const { result } = setup({ resetMfa: async () => ({ kind: "failed" }) });

      act(() => result.current.open("mfa-reset"));
      await act(() => result.current.confirm("mfa-reset", "Powód."));

      expect(result.current.dialog).toBe("mfa-reset");
      expect(result.current.failure).toEqual({ kind: "failed" });
      expect(result.current.isSending).toBe(false);

      act(() => result.current.close());
      act(() => result.current.open("suspend"));

      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("when a link of the history opens another account", () => {
    // The hook of one route, which stays mounted from one account to the next.
    const setupOnRoute = (requests: Partial<AdminAccountRequests> = {}) => {
      const handlers = {
        onChanged: vi.fn(),
        onReset: vi.fn(),
        onStale: vi.fn(),
      };
      const hook = renderHook(
        ({ accountId }) =>
          useAdminAccountActions({
            accountId,
            ...handlers,
            requests: {
              changeStatus: vi.fn(async (_, status) => ({
                kind: "changed" as const,
                account: { ...ACCOUNT, status },
              })),
              resetMfa: vi.fn(async () => ({ kind: "reset" as const })),
              ...requests,
            },
          }),
        { initialProps: { accountId: "a1" } },
      );

      return { ...hook, ...handlers };
    };

    it("carries over no notice, failure or dialog of the account left behind", async () => {
      const { result, rerender } = setupOnRoute({
        resetMfa: async () => ({ kind: "failed" }),
      });

      act(() => result.current.open("suspend"));
      await act(() => result.current.confirm("suspend", "Spam."));
      act(() => result.current.open("mfa-reset"));
      await act(() => result.current.confirm("mfa-reset", "Telefon."));

      expect(result.current.notice).toBe("suspend");
      expect(result.current.failure).toEqual({ kind: "failed" });

      rerender({ accountId: "a2" });

      expect(result.current.notice).toBeUndefined();
      expect(result.current.failure).toBeUndefined();
      expect(result.current.dialog).toBeUndefined();
      expect(result.current.isSending).toBe(false);
    });

    it("lets a request still running for the account left behind settle into nothing", async () => {
      let answer: (outcome: AccountStatusOutcome) => void = () => undefined;
      const { result, rerender, onChanged, onStale } = setupOnRoute({
        changeStatus: () =>
          new Promise<AccountStatusOutcome>((resolve) => {
            answer = resolve;
          }),
      });

      act(() => result.current.open("suspend"));

      let sent: Promise<void> = Promise.resolve();

      act(() => {
        sent = result.current.confirm("suspend", "Spam.");
      });
      rerender({ accountId: "a2" });
      await act(async () => {
        answer({
          kind: "changed",
          account: { ...ACCOUNT, status: "SUSPENDED" },
        });
        await sent;
      });

      expect(onChanged).not.toHaveBeenCalled();
      expect(onStale).not.toHaveBeenCalled();
      expect(result.current.notice).toBeUndefined();
      expect(result.current.isSending).toBe(false);
    });

    it("lets a two-step reset still running for the account left behind settle into nothing", async () => {
      let answer: (outcome: AccountMfaResetOutcome) => void = () => undefined;
      const { result, rerender, onReset } = setupOnRoute({
        resetMfa: () =>
          new Promise<AccountMfaResetOutcome>((resolve) => {
            answer = resolve;
          }),
      });

      let sent: Promise<void> = Promise.resolve();

      act(() => {
        sent = result.current.confirm("mfa-reset", "Telefon.");
      });
      rerender({ accountId: "a2" });
      await act(async () => {
        answer({ kind: "reset" });
        await sent;
      });

      expect(onReset).not.toHaveBeenCalled();
      expect(result.current.notice).toBeUndefined();
    });

    it("keeps the steps of the new account working", async () => {
      const { result, rerender, onChanged } = setupOnRoute();

      rerender({ accountId: "a2" });
      act(() => result.current.open("suspend"));

      expect(result.current.dialog).toBe("suspend");

      await act(() => result.current.confirm("suspend", "Spam."));

      expect(onChanged).toHaveBeenCalledTimes(1);
      expect(result.current.notice).toBe("suspend");
      expect(result.current.dialog).toBeUndefined();
    });
  });

  describe("without requests of its own", () => {
    it("sends the steps to the API", async () => {
      vi.mocked(changeAccountStatus).mockResolvedValue({
        kind: "changed",
        account: ACCOUNT,
      });
      vi.mocked(resetAccountMfa).mockResolvedValue({ kind: "reset" });

      const { result } = renderHook(() =>
        useAdminAccountActions({
          accountId: "a1",
          onChanged: vi.fn(),
          onReset: vi.fn(),
          onStale: vi.fn(),
        }),
      );

      await act(() => result.current.confirm("reinstate", "Wyjaśnione."));
      await act(() => result.current.confirm("mfa-reset", "Telefon."));

      expect(changeAccountStatus).toHaveBeenCalledWith(
        expect.anything(),
        "a1",
        "ACTIVE",
        "Wyjaśnione.",
      );
      expect(resetAccountMfa).toHaveBeenCalledWith(
        expect.anything(),
        "a1",
        "Telefon.",
      );
    });
  });
});
