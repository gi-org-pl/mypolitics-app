import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useLastListPage } from "./useLastListPage";

const listed = (page: number, totalPages: number) =>
  ({ kind: "listed", page: { page, totalPages } }) as const;

describe("useLastListPage()", () => {
  describe("given a page past the last one", () => {
    it("moves to the last page", () => {
      const onPage = vi.fn();

      renderHook(() => useLastListPage(listed(99, 3), 99, onPage));

      expect(onPage).toHaveBeenCalledWith(3);
    });
  });

  describe("given a page past the end of a list with nothing on it", () => {
    it("moves to the first page", () => {
      const onPage = vi.fn();

      renderHook(() => useLastListPage(listed(4, 0), 4, onPage));

      expect(onPage).toHaveBeenCalledWith(1);
    });
  });

  describe("given a page within the list", () => {
    it.each([
      [2, 3],
      [3, 3],
    ])("stays on page %i of %i", (page, totalPages) => {
      const onPage = vi.fn();

      renderHook(() => useLastListPage(listed(page, totalPages), page, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given the first page of an empty list", () => {
    it("stays", () => {
      const onPage = vi.fn();

      renderHook(() => useLastListPage(listed(1, 0), 1, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given the reading of another page, still shown while this one is read", () => {
    it("waits", () => {
      const onPage = vi.fn();

      renderHook(() => useLastListPage(listed(99, 3), 3, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });

  describe("given a failure or nothing read yet", () => {
    it("stays", () => {
      const onPage = vi.fn();

      renderHook(() => useLastListPage({ kind: "failed" }, 5, onPage));
      renderHook(() => useLastListPage(undefined, 5, onPage));

      expect(onPage).not.toHaveBeenCalled();
    });
  });
});
