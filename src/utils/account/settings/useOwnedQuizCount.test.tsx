import { i18n } from "@lingui/core";
import { I18nProvider } from "@lingui/react";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { listOwnedQuizzes } from "@/services/owner-quizzes/client/listOwnedQuizzes";

import { useOwnedQuizCount } from "./useOwnedQuizCount";

vi.mock("@/services/owner-quizzes/client/listOwnedQuizzes", () => ({
  listOwnedQuizzes: vi.fn(),
}));

const list = vi.mocked(listOwnedQuizzes);

const wrapper = ({ children }: { children: ReactNode }) => (
  <I18nProvider i18n={i18n}>{children}</I18nProvider>
);

describe("useOwnedQuizCount()", () => {
  afterEach(() => {
    list.mockReset();
  });

  describe("given the API lists the person's quizzes", () => {
    it("is their number, asked in the page's language", async () => {
      list.mockResolvedValue([{}, {}, {}] as never);

      const { result } = renderHook(() => useOwnedQuizCount(true), { wrapper });

      expect(result.current).toBeUndefined();
      await waitFor(() => expect(result.current).toBe(3));
      expect(list).toHaveBeenCalledWith(expect.anything(), i18n.locale);
    });
  });

  describe("given no session", () => {
    it("is nothing", async () => {
      list.mockResolvedValue(null);

      const { result } = renderHook(() => useOwnedQuizCount(true), { wrapper });

      await waitFor(() => expect(list).toHaveBeenCalled());
      expect(result.current).toBeUndefined();
    });
  });

  describe("given the API cannot be read", () => {
    it("is nothing", async () => {
      list.mockRejectedValue(new Error("down"));

      const { result } = renderHook(() => useOwnedQuizCount(true), { wrapper });

      await waitFor(() => expect(list).toHaveBeenCalled());
      expect(result.current).toBeUndefined();
    });
  });

  describe("given it is not to be asked", () => {
    it("asks nothing", () => {
      const { result } = renderHook(() => useOwnedQuizCount(false), {
        wrapper,
      });

      expect(list).not.toHaveBeenCalled();
      expect(result.current).toBeUndefined();
    });
  });

  describe("given an answer after the page is gone", () => {
    it("keeps nothing", async () => {
      let answer: (value: never[]) => void = () => undefined;
      list.mockReturnValue(
        new Promise((resolve) => {
          answer = resolve;
        }),
      );

      const { result, unmount } = renderHook(() => useOwnedQuizCount(true), {
        wrapper,
      });
      unmount();
      answer([]);

      await Promise.resolve();
      expect(result.current).toBeUndefined();
    });
  });
});
