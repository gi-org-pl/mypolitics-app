import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";

import {
  type AdminQuizRequests,
  useAdminQuizActions,
} from "./useAdminQuizActions";

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const setup = (
  requests: Partial<AdminQuizRequests> = {},
  onOwnerChanged?: (ownerAccountId: string | undefined) => void,
) => {
  const onChanged = vi.fn();
  const onConflict = vi.fn();
  const changeStatus = vi.fn<AdminQuizRequests["changeStatus"]>(
    async (_, status) => ({ kind: "changed", change: { status } }),
  );
  const setOwner = vi.fn<AdminQuizRequests["setOwner"]>(async () => ({
    kind: "assigned",
  }));
  const hook = renderHook(() =>
    useAdminQuizActions({
      surveyId: "s1",
      onChanged,
      onOwnerChanged,
      onConflict,
      requests: { changeStatus, setOwner, ...requests },
    }),
  );

  return { ...hook, onChanged, onConflict, changeStatus, setOwner };
};

describe("useAdminQuizActions()", () => {
  describe.each([
    ["approve", "PUBLISHED"],
    ["send-back", "BACK_FOR_FIXES"],
    ["reject", "REJECTED"],
    ["remove", "REMOVED"],
  ] as const)("when the %s move is confirmed", (move, status) => {
    it("asks for the status with the trimmed reason, closes the dialog and says it is done", async () => {
      vi.mocked(sendPosthogEvent).mockClear();
      const { result, changeStatus, onChanged } = setup();

      act(() => result.current.open(move));
      await act(() => result.current.move(move, "  Powód.  "));

      expect(changeStatus).toHaveBeenCalledWith("s1", status, "Powód.");
      expect(onChanged).toHaveBeenCalledWith({ status });
      expect(result.current.dialog).toBeUndefined();
      expect(result.current.notice).toBe(move);
      expect(vi.mocked(sendPosthogEvent).mock.calls).toEqual(
        move === "approve" ? [["quiz_published"]] : [],
      );
      expect(result.current.isSending).toBe(false);
    });
  });

  describe("given the quiz changed meanwhile", () => {
    it("closes the dialog, says so and reads the quiz again", async () => {
      const { result, onConflict, onChanged } = setup({
        changeStatus: async () => ({ kind: "conflict", message: "x" }),
      });

      act(() => result.current.open("approve"));
      await act(() => result.current.move("approve", "OK"));

      expect(onConflict).toHaveBeenCalledTimes(1);
      expect(onChanged).not.toHaveBeenCalled();
      expect(result.current.dialog).toBeUndefined();
      expect(result.current.notice).toBe("conflict");
    });
  });

  describe("given another failure", () => {
    it("keeps the dialog open with the failure, until it is opened anew", async () => {
      const { result } = setup({
        changeStatus: async () => ({ kind: "failed" }),
      });

      act(() => result.current.open("send-back"));
      await act(() => result.current.move("send-back", "Popraw."));

      expect(result.current.dialog).toBe("send-back");
      expect(result.current.failure).toEqual({ kind: "failed" });
      expect(result.current.isSending).toBe(false);

      act(() => result.current.close());
      act(() => result.current.open("approve"));

      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("when an author is assigned", () => {
    it("asks for the owner, closes the dialog and says it is done", async () => {
      const { result, setOwner } = setup();

      act(() => result.current.open("owner"));
      await act(() => result.current.assignOwner("acc-1", " Prośba autora. "));

      expect(setOwner).toHaveBeenCalledWith("s1", "acc-1", "Prośba autora.");
      expect(result.current.dialog).toBeUndefined();
      expect(result.current.notice).toBe("owner");
    });
  });

  describe("given no owner chosen", () => {
    it("leaves the quiz without one and says so", async () => {
      const onOwnerChanged = vi.fn();
      const { result, setOwner } = setup({}, onOwnerChanged);

      act(() => result.current.open("owner"));
      await act(() => result.current.assignOwner(null, "Quiz redakcji."));

      expect(setOwner).toHaveBeenCalledWith("s1", null, "Quiz redakcji.");
      expect(result.current.notice).toBe("owner-cleared");
      expect(onOwnerChanged).toHaveBeenCalledWith(undefined);
    });
  });

  describe("given an account that cannot own the quiz", () => {
    it("keeps the dialog open with the failure", async () => {
      const { result } = setup({
        setOwner: async () => ({ kind: "invalid", fields: [] }),
      });

      act(() => result.current.open("owner"));
      await act(() => result.current.assignOwner("acc-1", "Powód."));

      expect(result.current.dialog).toBe("owner");
      expect(result.current.failure).toEqual({ kind: "invalid", fields: [] });
    });
  });

  describe("when the dialog is closed while its request runs", () => {
    it("stays open, and the answer lands in it", async () => {
      let answer: (outcome: { kind: "failed" }) => void = () => {};
      const { result } = setup({
        changeStatus: () =>
          new Promise((resolve) => {
            answer = resolve;
          }),
      });

      act(() => result.current.open("approve"));

      let sent: Promise<void> | undefined;

      act(() => {
        sent = result.current.move("approve", "Powód.");
      });
      act(() => result.current.close());

      expect(result.current.dialog).toBe("approve");

      await act(async () => {
        answer({ kind: "failed" });
        await sent;
      });

      expect(result.current.dialog).toBe("approve");
      expect(result.current.failure).toEqual({ kind: "failed" });

      act(() => result.current.close());

      expect(result.current.dialog).toBeUndefined();
    });
  });
});
