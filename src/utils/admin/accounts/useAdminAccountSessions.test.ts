import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAccountSessions } from "@/services/admin/client/listAccountSessions";

import { useAdminAccountSessions } from "./useAdminAccountSessions";

vi.mock("@/services/admin/client/getAdminHttpClient");
vi.mock("@/services/admin/client/listAccountSessions");

describe("useAdminAccountSessions()", () => {
  describe("given a page of sessions", () => {
    it("asks for the first page and is ready with it", async () => {
      const page = {
        items: [
          {
            id: "s1",
            method: "google" as const,
            expiresAt: "2026-12-31T10:00:00.000Z",
          },
        ],
        page: 1,
        totalPages: 1,
      };

      vi.mocked(listAccountSessions).mockResolvedValue({
        kind: "listed",
        page,
      });

      const { result } = renderHook(() => useAdminAccountSessions("a1"));

      await waitFor(() =>
        expect(result.current.state).toEqual({ kind: "ready", page }),
      );
      expect(listAccountSessions).toHaveBeenCalledWith(
        getAdminHttpClient(),
        "a1",
        { page: 1, pageSize: 10 },
        expect.any(AbortSignal),
      );
    });
  });

  describe("given a refusal of the panel", () => {
    it("fails naming it", async () => {
      vi.mocked(listAccountSessions).mockResolvedValue({ kind: "forbidden" });

      const { result } = renderHook(() => useAdminAccountSessions("a1"));

      await waitFor(() =>
        expect(result.current.state).toEqual({
          kind: "failed",
          refusal: "forbidden",
        }),
      );
    });
  });
});
