import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { useAdminQuizPart } from "./useAdminQuizPart";

const renderAt = (address: string) =>
  renderHook(() => ({ part: useAdminQuizPart(), location: useLocation() }), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[address]}>{children}</MemoryRouter>
    ),
  });

describe("useAdminQuizPart", () => {
  describe("given what the address names", () => {
    it.each([
      ["no part", "/admin/quizzes/1", "settings"],
      ["a part", "/admin/quizzes/1?view=results", "results"],
      ["a part there is not", "/admin/quizzes/1?view=other", "settings"],
    ])("opens the right one for %s", (_, address, part) => {
      const { result } = renderAt(address);

      expect(result.current.part[0]).toBe(part);
    });
  });

  describe("when the part changes", () => {
    it("writes it to the address and keeps the other parameters", () => {
      const { result } = renderAt("/admin/quizzes/1?lang=en");

      act(() => result.current.part[1]("results"));

      expect(result.current.part[0]).toBe("results");
      expect(result.current.location.search).toBe("?lang=en&view=results");
    });

    it("leaves the default part out of the address", () => {
      const { result } = renderAt("/admin/quizzes/1?view=results");

      act(() => result.current.part[1]("settings"));

      expect(result.current.part[0]).toBe("settings");
      expect(result.current.location.search).toBe("");
    });
  });
});
