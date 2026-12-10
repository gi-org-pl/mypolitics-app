import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { AdminAccountActivityState } from "@/types/admin";

import {
  type AdminAccountActivityLoader,
  useAdminAccountActivity,
} from "./useAdminAccountActivity";

type Loaded = Exclude<AdminAccountActivityState<string>, { kind: "loading" }>;

const ready = (page: number): Loaded => ({
  kind: "ready",
  page: { items: [`item ${page}`], page, totalPages: 3 },
});

const answeringPages = () =>
  vi.fn<AdminAccountActivityLoader<string>>(async (_, page) => ready(page));

describe("useAdminAccountActivity()", () => {
  describe("while the first page is read", () => {
    it("is loading", () => {
      const { result } = renderHook(() =>
        useAdminAccountActivity("a1", () => new Promise(() => {})),
      );

      expect(result.current.state).toEqual({ kind: "loading" });
    });
  });

  describe("given the first page", () => {
    it("asks for it and is ready", async () => {
      const load = answeringPages();
      const { result } = renderHook(() => useAdminAccountActivity("a1", load));

      await waitFor(() => expect(result.current.state).toEqual(ready(1)));
      expect(load).toHaveBeenCalledWith("a1", 1, expect.any(AbortSignal));
    });
  });

  describe("when another page is chosen", () => {
    it("is loading until the page is read", async () => {
      const load = answeringPages();
      const { result } = renderHook(() => useAdminAccountActivity("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.setPage(2));

      expect(result.current.state).toEqual({ kind: "loading" });

      await waitFor(() => expect(result.current.state).toEqual(ready(2)));
    });
  });

  describe("when a reading failed and is retried", () => {
    it("reads the same page again", async () => {
      const load = vi
        .fn<AdminAccountActivityLoader<string>>()
        .mockResolvedValueOnce({ kind: "failed" })
        .mockResolvedValue(ready(1));
      const { result } = renderHook(() => useAdminAccountActivity("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("failed"));
      act(() => result.current.retry());
      await waitFor(() => expect(result.current.state).toEqual(ready(1)));
      expect(load).toHaveBeenCalledTimes(2);
    });
  });

  describe("when the list is reloaded from a later page", () => {
    it("starts over from the first page", async () => {
      const load = answeringPages();
      const { result } = renderHook(() => useAdminAccountActivity("a1", load));

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      act(() => result.current.setPage(3));
      await waitFor(() => expect(result.current.state).toEqual(ready(3)));
      act(() => result.current.reload());
      await waitFor(() => expect(result.current.state).toEqual(ready(1)));
    });
  });

  describe("when the account changes", () => {
    it("reads the first page of the other account", async () => {
      const load = answeringPages();
      const { result, rerender } = renderHook(
        ({ id }) => useAdminAccountActivity(id, load),
        { initialProps: { id: "a1" } },
      );

      await waitFor(() => expect(result.current.state.kind).toBe("ready"));
      rerender({ id: "a2" });
      await waitFor(() =>
        expect(load).toHaveBeenLastCalledWith("a2", 1, expect.any(AbortSignal)),
      );
    });
  });
});
