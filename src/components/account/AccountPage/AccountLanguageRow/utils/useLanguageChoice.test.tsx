import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AccountClient, UpdateAccountOutcome } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useLanguageChoice } from "./useLanguageChoice";

const renderChoice = (updateAccount: AccountClient["updateAccount"]) => {
  const value = createSessionValue({
    client: createFakeAuthClient({ updateAccount }),
  });

  return {
    value,
    ...renderHook(() => useLanguageChoice("pl"), {
      wrapper: SessionWrapper(value),
    }),
  };
};

describe("useLanguageChoice()", () => {
  describe("given the language of the account", () => {
    it("shows it, with nothing being saved", () => {
      const { result } = renderChoice(vi.fn());

      expect(result.current).toMatchObject({
        value: "pl",
        isSaving: false,
        error: undefined,
      });
    });
  });

  describe("given another language is chosen", () => {
    it("shows it at once and saves it", async () => {
      let answer: (outcome: UpdateAccountOutcome) => void = () => undefined;
      const updateAccount = vi.fn(
        () =>
          new Promise<UpdateAccountOutcome>((resolve) => {
            answer = resolve;
          }),
      );
      const { result, value } = renderChoice(updateAccount);

      let saving: Promise<void> = Promise.resolve();
      act(() => {
        saving = result.current.choose("en");
      });

      expect(result.current).toMatchObject({ value: "en", isSaving: true });
      expect(updateAccount).toHaveBeenCalledWith({ language: "en" });

      const account = createAuthAccount({ language: "en" });
      await act(async () => {
        answer({ kind: "done", account });
        await saving;
      });

      expect(value.setSignedIn).toHaveBeenCalledWith(account);
      expect(result.current).toMatchObject({
        isSaving: false,
        error: undefined,
      });
    });
  });

  describe("given the language it already has", () => {
    it("sends nothing", async () => {
      const updateAccount = vi.fn();
      const { result } = renderChoice(updateAccount);

      await act(() => result.current.choose("pl"));

      expect(updateAccount).not.toHaveBeenCalled();
    });
  });

  describe("given the change is not saved", () => {
    it("goes back and says to try again", async () => {
      const { result } = renderChoice(
        vi.fn().mockResolvedValue({ kind: "failed" }),
      );

      await act(() => result.current.choose("en"));

      expect(result.current).toMatchObject({
        value: "pl",
        isSaving: false,
        error: "Nie udało się zmienić języka. Spróbuj jeszcze raz.",
      });
    });

    it("says a refused language the same way", async () => {
      const { result } = renderChoice(
        vi.fn().mockResolvedValue({ kind: "invalid", fields: ["language"] }),
      );

      await act(() => result.current.choose("en"));

      expect(result.current.error).toBe(
        "Nie udało się zmienić języka. Spróbuj jeszcze raz.",
      );
    });

    it("says how long to wait after too many tries", async () => {
      const { result } = renderChoice(
        vi
          .fn()
          .mockResolvedValue({ kind: "rate-limited", retryAfterSeconds: 300 }),
      );

      await act(() => result.current.choose("en"));

      expect(result.current.error).toBe(
        "Za dużo prób. Spróbuj ponownie za 5 min.",
      );
    });
  });

  describe("given a choice while the last one is being saved", () => {
    it("ignores it", async () => {
      const updateAccount = vi.fn(
        () => new Promise<UpdateAccountOutcome>(() => undefined),
      );
      const { result } = renderChoice(updateAccount);

      act(() => {
        void result.current.choose("en");
      });
      await act(() => result.current.choose("pl"));

      expect(updateAccount).toHaveBeenCalledOnce();
    });
  });
});
