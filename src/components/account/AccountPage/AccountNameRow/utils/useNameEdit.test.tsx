import { act, renderHook } from "@testing-library/react";
import type { FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";

import type { AccountClient } from "@/types/auth";
import { createAuthAccount } from "@/utils/vitest/auth/createAuthAccount";
import { createFakeAuthClient } from "@/utils/vitest/auth/createFakeAuthClient";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { SessionWrapper } from "@/utils/vitest/auth/SessionWrapper";

import { useNameEdit } from "./useNameEdit";

const EVENT = { preventDefault: vi.fn() } as unknown as FormEvent;

const renderEdit = (
  updateAccount: AccountClient["updateAccount"] = vi
    .fn()
    .mockResolvedValue({ kind: "failed" }),
) => {
  const value = createSessionValue({
    client: createFakeAuthClient({ updateAccount }),
  });
  const rendered = renderHook(() => useNameEdit("Ala Nowak"), {
    wrapper: SessionWrapper(value),
  });

  act(() => rendered.result.current.start());

  return { ...rendered, value, updateAccount };
};

describe("useNameEdit()", () => {
  describe("given the edit is started", () => {
    it("opens with the name and no message", () => {
      const { result } = renderEdit();

      expect(result.current).toMatchObject({
        isEditing: true,
        value: "Ala Nowak",
        error: undefined,
      });
    });
  });

  describe("given a new name is saved", () => {
    it("sends it without the spaces around it and closes", async () => {
      const account = createAuthAccount({ name: "Alicja" });
      const { result, updateAccount, value } = renderEdit(
        vi.fn().mockResolvedValue({ kind: "done", account }),
      );

      act(() => result.current.change("  Alicja "));
      await act(() => result.current.submit(EVENT));

      expect(updateAccount).toHaveBeenCalledWith({ name: "Alicja" });
      expect(value.setSignedIn).toHaveBeenCalledWith(account);
      expect(result.current.isEditing).toBe(false);
    });
  });

  describe("given the name is not changed", () => {
    it("closes without sending", async () => {
      const { result, updateAccount } = renderEdit();

      await act(() => result.current.submit(EVENT));

      expect(updateAccount).not.toHaveBeenCalled();
      expect(result.current.isEditing).toBe(false);
    });
  });

  describe("given a name the API's rule refuses", () => {
    it("says what is wrong without sending, until the name changes", async () => {
      const { result, updateAccount } = renderEdit();

      act(() => result.current.change("   "));
      await act(() => result.current.submit(EVENT));

      expect(updateAccount).not.toHaveBeenCalled();
      expect(result.current.error).toBe("Wpisz imię.");

      act(() => result.current.change("a".repeat(65)));
      expect(result.current.error).toBeUndefined();
      await act(() => result.current.submit(EVENT));
      expect(result.current.error).toBe("Imię może mieć najwyżej 64 znaki.");
    });
  });

  describe("given the API does not save it", () => {
    it.each([
      [
        { kind: "invalid", fields: ["name"] },
        "Tego imienia nie da się zapisać. Zmień je i spróbuj jeszcze raz.",
      ],
      [
        { kind: "failed" },
        "Nie udało się zapisać imienia. Spróbuj jeszcze raz.",
      ],
      [
        { kind: "rate-limited" },
        "Za dużo prób. Spróbuj ponownie za kilka minut.",
      ],
    ])("stays open and says why (%j)", async (outcome, text) => {
      const { result } = renderEdit(vi.fn().mockResolvedValue(outcome));

      act(() => result.current.change("Alicja"));
      await act(() => result.current.submit(EVENT));

      expect(result.current).toMatchObject({
        isEditing: true,
        isSaving: false,
        error: text,
      });
    });
  });

  describe("given the session ended in the meantime", () => {
    it("closes, and the session is read again", async () => {
      const { result, value } = renderEdit(
        vi.fn().mockResolvedValue({ kind: "signed-out" }),
      );

      act(() => result.current.change("Alicja"));
      await act(() => result.current.submit(EVENT));

      expect(result.current.isEditing).toBe(false);
      expect(value.refresh).toHaveBeenCalledOnce();
    });
  });

  describe("given a save on the way", () => {
    it("neither cancels nor sends again", async () => {
      const updateAccount = vi.fn(() => new Promise<never>(() => undefined));
      const { result } = renderEdit(updateAccount);

      act(() => result.current.change("Alicja"));
      act(() => {
        void result.current.submit(EVENT);
      });
      expect(result.current.isSaving).toBe(true);

      act(() => result.current.cancel());
      await act(() => result.current.submit(EVENT));

      expect(result.current.isEditing).toBe(true);
      expect(updateAccount).toHaveBeenCalledOnce();
    });
  });

  describe("given the edit is cancelled", () => {
    it("closes and gives the focus back to the pencil", () => {
      const { result } = renderEdit();
      const pencil = document.createElement("button");
      document.body.append(pencil);
      result.current.pencilRef.current = pencil;

      act(() => result.current.cancel());

      expect(result.current.isEditing).toBe(false);
      expect(pencil).toHaveFocus();
      pencil.remove();
    });
  });
});
