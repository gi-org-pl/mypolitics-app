import { afterEach, describe, expect, it, vi } from "vitest";

import { getSessionStorageKey } from "./getSessionStorageKey";
import { subscribeSurveyProgress } from "./subscribeSurveyProgress";
import { notifySurveyProgress } from "./surveyProgressListeners";

const changeInAnotherTab = (key: string | null) =>
  window.dispatchEvent(new StorageEvent("storage", { key }));

describe("subscribeSurveyProgress()", () => {
  const onChange = vi.fn();
  let unsubscribe = () => {};

  afterEach(() => {
    unsubscribe();
    onChange.mockReset();
  });

  it("tells of a change on this page", () => {
    unsubscribe = subscribeSurveyProgress(onChange);

    notifySurveyProgress();

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["the record of a quiz", getSessionStorageKey("quiz")],
    ["the whole storage", null],
  ])("tells of a change of %s in another tab", (_, key) => {
    unsubscribe = subscribeSurveyProgress(onChange);

    changeInAnotherTab(key);

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("says nothing of another key", () => {
    unsubscribe = subscribeSurveyProgress(onChange);

    changeInAnotherTab("other");

    expect(onChange).not.toHaveBeenCalled();
  });

  it("stops when it is left", () => {
    subscribeSurveyProgress(onChange)();

    notifySurveyProgress();
    changeInAnotherTab(null);

    expect(onChange).not.toHaveBeenCalled();
  });
});
