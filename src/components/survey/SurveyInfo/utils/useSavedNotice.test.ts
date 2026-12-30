import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { FRESH_SAVE_MS } from "../SurveyInfo.constants";
import type { SavedStatus } from "../SurveyInfo.types";
import { useSavedNotice } from "./useSavedNotice";

const renderNotice = (status: SavedStatus, count: number) =>
  renderHook((props) => useSavedNotice(props.status, props.count), {
    initialProps: { status, count },
  });

const passNotice = () => act(() => vi.advanceTimersByTime(FRESH_SAVE_MS));

describe("useSavedNotice()", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("says nothing before an answer, of a new quiz or a continued one", () => {
    expect(renderNotice("waiting", 0).result.current).toEqual({
      isFresh: false,
      announced: undefined,
    });
    expect(renderNotice("saved", 7).result.current).toEqual({
      isFresh: false,
      announced: undefined,
    });
  });

  it("marks every save for a moment, and announces only the first", () => {
    const { result, rerender } = renderNotice("waiting", 0);

    rerender({ status: "saved", count: 1 });
    expect(result.current).toEqual({ isFresh: true, announced: "saved" });

    passNotice();
    expect(result.current).toEqual({ isFresh: false, announced: undefined });

    rerender({ status: "saved", count: 2 });
    expect(result.current).toEqual({ isFresh: true, announced: undefined });

    passNotice();
    expect(result.current.isFresh).toBe(false);
  });

  it("does not repeat the announcement after a reset", () => {
    const { result, rerender } = renderNotice("waiting", 0);

    rerender({ status: "saved", count: 1 });
    passNotice();
    rerender({ status: "waiting", count: 0 });
    rerender({ status: "saved", count: 1 });

    expect(result.current).toEqual({ isFresh: true, announced: undefined });
  });

  it("announces a refused save once, and marks none", () => {
    const { result, rerender } = renderNotice("failed", 0);
    expect(result.current.announced).toBeUndefined();

    rerender({ status: "failed", count: 1 });
    expect(result.current).toEqual({ isFresh: false, announced: "failed" });

    passNotice();
    rerender({ status: "failed", count: 2 });
    expect(result.current).toEqual({ isFresh: false, announced: undefined });
  });

  it("does not mark a step back", () => {
    const { result, rerender } = renderNotice("saved", 3);

    rerender({ status: "saved", count: 2 });

    expect(result.current).toEqual({ isFresh: false, announced: undefined });
  });
});
