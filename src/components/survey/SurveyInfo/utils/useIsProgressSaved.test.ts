import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useIsProgressSaved } from "./useIsProgressSaved";

const renderIsSaved = () => {
  const survey = createSurvey({ id: crypto.randomUUID() });

  return renderHook(() => {
    const api = useSurveySession(survey);

    return { ...api, isSaved: useIsProgressSaved(survey, api.session) };
  }).result;
};

const refuseWrites = () =>
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new DOMException("Full", "QuotaExceededError");
  });

describe("useIsProgressSaved()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("is true all the time while the browser keeps the answers", () => {
    const result = renderIsSaved();
    expect(result.current.isSaved).toBe(true);

    act(() => result.current.skipCategories());
    expect(result.current.isSaved).toBe(true);

    act(() => result.current.answer("q1-agree"));
    expect(result.current.isSaved).toBe(true);

    act(() => result.current.back());
    expect(result.current.isSaved).toBe(true);
  });

  it("is false from the start when the browser refuses writes", () => {
    refuseWrites();

    const result = renderIsSaved();
    expect(result.current.isSaved).toBe(false);

    act(() => result.current.skipCategories());
    act(() => result.current.answer("q1-agree"));
    expect(result.current.isSaved).toBe(false);
  });

  it("is false once a write is refused", () => {
    const result = renderIsSaved();

    act(() => result.current.skipCategories());
    refuseWrites();
    act(() => result.current.answer("q1-agree"));

    expect(result.current.isSaved).toBe(false);
  });

  it("follows the storage being cleared in another tab", () => {
    const result = renderIsSaved();

    act(() => result.current.skipCategories());
    act(() => result.current.answer("q1-agree"));
    act(() => {
      localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });

    expect(result.current.isSaved).toBe(false);
  });
});
