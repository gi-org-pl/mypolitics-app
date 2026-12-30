import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccountOutcome } from "@/types/admin";

import { useAdminQuizSenders } from "./useAdminQuizSenders";

type Load = (id: string) => Promise<AdminAccountOutcome>;

const accountOf = (id: string, name?: string): AdminAccountOutcome => ({
  kind: "read",
  account: {
    id,
    name,
    email: `${id}@example.org`,
    roles: [],
    status: "ACTIVE",
    createdAt: "2026-12-01T10:00:00.000Z",
  } as unknown as Extract<AdminAccountOutcome, { kind: "read" }>["account"],
});

describe("useAdminQuizSenders()", () => {
  describe("given accounts the API lets see", () => {
    it("names each once, without a name by its e-mail, and leaves out one it cannot read", async () => {
      const load = vi.fn<Load>(async (id) =>
        id === "gone"
          ? { kind: "not-found" }
          : accountOf(id, id === "a" ? "Alicja Nowak" : undefined),
      );
      const { result, rerender } = renderHook(
        ({ ids }) => useAdminQuizSenders(ids, load),
        { initialProps: { ids: ["b", "a", "a", "gone"] } },
      );

      await waitFor(() => expect(load).toHaveBeenCalledTimes(3));
      await waitFor(() =>
        expect(Object.fromEntries(result.current.names)).toEqual({
          a: "Alicja Nowak",
          b: "b@example.org",
        }),
      );

      rerender({ ids: ["a", "c"] });

      await waitFor(() => expect(result.current.names.has("c")).toBe(true));
      expect(load).toHaveBeenCalledTimes(4);
      expect(result.current.isRefused).toBe(false);
    });
  });

  describe("given accounts the API refuses", () => {
    it("asks for one only and names nobody, on another page too", async () => {
      const load = vi.fn<Load>(async () => ({ kind: "forbidden" }));
      const { result, rerender } = renderHook(
        ({ ids }) => useAdminQuizSenders(ids, load),
        { initialProps: { ids: ["a", "b", "c"] } },
      );

      await waitFor(() => expect(result.current.isRefused).toBe(true));

      rerender({ ids: ["d"] });

      expect(load).toHaveBeenCalledTimes(1);
      expect(result.current.names.size).toBe(0);
    });
  });

  describe("given no accounts", () => {
    it("asks for none", () => {
      const load = vi.fn<Load>();

      renderHook(() => useAdminQuizSenders([], load));

      expect(load).not.toHaveBeenCalled();
    });
  });
});
