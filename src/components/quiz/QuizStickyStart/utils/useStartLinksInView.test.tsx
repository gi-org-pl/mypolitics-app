import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useStartLinksInView } from "./useStartLinksInView";

type Callback = (
  entries: { target: Element; isIntersecting: boolean }[],
) => void;

let callback: Callback = () => undefined;
const observed: Element[] = [];
const disconnect = vi.fn();

describe("useStartLinksInView()", () => {
  beforeEach(() => {
    observed.length = 0;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(next: Callback) {
          callback = next;
        }

        observe(element: Element) {
          observed.push(element);
        }

        disconnect = disconnect;
      },
    );
    document.body.innerHTML =
      '<a data-sticky-start-yield href="/a">A</a><a href="/b">B</a><a data-sticky-start-yield href="/c">C</a>';
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("watches the marked links only", () => {
    renderHook(() => useStartLinksInView("data-sticky-start-yield"));

    expect(observed.map((link) => link.getAttribute("href"))).toEqual([
      "/a",
      "/c",
    ]);
  });

  it("is true while one of them is on screen, and false when none is", () => {
    const { result } = renderHook(() =>
      useStartLinksInView("data-sticky-start-yield"),
    );
    const [first, second] = observed;

    expect(result.current).toBe(false);

    act(() => callback([{ target: first, isIntersecting: true }]));
    expect(result.current).toBe(true);

    act(() => callback([{ target: second, isIntersecting: true }]));
    act(() => callback([{ target: first, isIntersecting: false }]));
    expect(result.current).toBe(true);

    act(() => callback([{ target: second, isIntersecting: false }]));
    expect(result.current).toBe(false);
  });

  it("stops watching when left", () => {
    const { unmount } = renderHook(() =>
      useStartLinksInView("data-sticky-start-yield"),
    );

    unmount();

    expect(disconnect).toHaveBeenCalled();
  });

  it("says none is on screen where the browser cannot tell", () => {
    vi.stubGlobal("IntersectionObserver", undefined);

    expect(
      renderHook(() => useStartLinksInView("data-sticky-start-yield")).result
        .current,
    ).toBe(false);
  });
});
