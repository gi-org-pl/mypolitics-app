import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useSurveySession } from "@/utils/survey/session/useSurveySession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { useSavedStatus } from "./useSavedStatus";

const renderStatus = () => {
  const survey = createSurvey({ id: crypto.randomUUID() });

  return renderHook(() => {
    const api = useSurveySession(survey);

    return { ...api, status: useSavedStatus(survey, api.session) };
  }).result;
};

describe("useSavedStatus()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("follows the answers", () => {
    const result = renderStatus();

    act(() => result.current.skipCategories());
    expect(result.current.status).toBe("waiting");

    act(() => result.current.answer("q1-agree"));
    expect(result.current.status).toBe("saved");

    act(() => result.current.back());
    expect(result.current.status).toBe("waiting");
  });

  it("is failed when the browser refuses the write", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });

    const result = renderStatus();

    act(() => result.current.skipCategories());
    act(() => result.current.answer("q1-agree"));

    expect(result.current.status).toBe("failed");
  });

  it("follows the storage being cleared in another tab", () => {
    const result = renderStatus();

    act(() => result.current.skipCategories());
    act(() => result.current.answer("q1-agree"));
    act(() => {
      localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });

    expect(result.current.status).toBe("failed");
  });
});
