import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useModuleInfo } from "./useModuleInfo";

describe("useModuleInfo()", () => {
  it("is closed at first, and can be opened", () => {
    const { result } = renderHook(() => useModuleInfo());

    expect(result.current.isOpen).toBe(false);
    expect(result.current.open).toBeTypeOf("function");
  });

  it("opens, and closes again", () => {
    const { result } = renderHook(() => useModuleInfo());

    act(() => result.current.open());

    expect(result.current.isOpen).toBe(true);

    act(() => result.current.close());

    expect(result.current.isOpen).toBe(false);
  });

  it("keeps the same functions between renders, open or closed", () => {
    const { result } = renderHook(() => useModuleInfo());
    const { open, close } = result.current;

    act(() => result.current.open());

    expect(result.current.open).toBe(open);
    expect(result.current.close).toBe(close);
  });
});
