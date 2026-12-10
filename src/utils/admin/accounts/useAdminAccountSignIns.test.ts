import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import { listAccountSignIns } from "@/services/admin/client/listAccountSignIns";

import { useAdminAccountSignIns } from "./useAdminAccountSignIns";

vi.mock("@/services/admin/client/getAdminHttpClient");
vi.mock("@/services/admin/client/listAccountSignIns");

describe("useAdminAccountSignIns()", () => {
  describe("given a page of sign-ins", () => {
    it("asks for the first page and is ready with it", async () => {
      const page = {
        items: [{ method: "google" as const, signedInAt: "2026-12-01" }],
        page: 1,
        totalPages: 1,
      };

      vi.mocked(listAccountSignIns).mockResolvedValue({
        kind: "listed",
        page,
      });

      const { result } = renderHook(() => useAdminAccountSignIns("a1"));

      await waitFor(() =>
        expect(result.current.state).toEqual({ kind: "ready", page }),
      );
      expect(listAccountSignIns).toHaveBeenCalledWith(
        getAdminHttpClient(),
        "a1",
        { page: 1, pageSize: 10 },
        expect.any(AbortSignal),
      );
    });
  });

  describe("given a refusal of the panel", () => {
    it("fails naming it", async () => {
      vi.mocked(listAccountSignIns).mockResolvedValue({ kind: "forbidden" });

      const { result } = renderHook(() => useAdminAccountSignIns("a1"));

      await waitFor(() =>
        expect(result.current.state).toEqual({
          kind: "failed",
          refusal: "forbidden",
        }),
      );
    });
  });
});
