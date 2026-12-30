import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { useStatisticsType } from "./useStatisticsType";

const render = (search: string) =>
  renderHook(() => ({ ...useStatisticsType(), search: useLocation().search }), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <MemoryRouter initialEntries={[`/admin/statistics${search}`]}>
        {children}
      </MemoryRouter>
    ),
  });

describe("useStatisticsType()", () => {
  it.each([
    ["", "all"],
    ["?type=official", "OFFICIAL"],
    ["?type=other", "all"],
  ])("reads the address %s as %s", (search, type) => {
    expect(render(search).result.current.type).toBe(type);
  });

  it("keeps a type in the address, and every quiz out of it", () => {
    const { result } = render("");

    act(() => result.current.setType("COMMUNITY"));

    expect(result.current.search).toBe("?type=community");

    act(() => result.current.setType("all"));

    expect(result.current.search).toBe("");
    expect(result.current.type).toBe("all");
  });
});
