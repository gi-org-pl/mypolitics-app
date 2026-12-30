import { afterEach, describe, expect, it, vi } from "vitest";

import { REMEMBERED_DEMOGRAPHICS_STORAGE_KEY } from "@/constants/survey";

import { notifyRememberedDemographics } from "./rememberedDemographicsListeners";
import { subscribeRememberedDemographics } from "./subscribeRememberedDemographics";

const changeInAnotherTab = (key: string | null) =>
  window.dispatchEvent(new StorageEvent("storage", { key }));

describe("subscribeRememberedDemographics()", () => {
  const onChange = vi.fn();
  let unsubscribe = () => {};

  afterEach(() => {
    unsubscribe();
    onChange.mockReset();
  });

  it("tells of a change on this page", () => {
    unsubscribe = subscribeRememberedDemographics(onChange);

    notifyRememberedDemographics();

    expect(onChange).toHaveBeenCalledOnce();
  });

  it.each([
    ["the demographics", REMEMBERED_DEMOGRAPHICS_STORAGE_KEY],
    ["the whole storage", null],
  ])("tells of a change of %s in another tab", (_, key) => {
    unsubscribe = subscribeRememberedDemographics(onChange);

    changeInAnotherTab(key);

    expect(onChange).toHaveBeenCalledOnce();
  });

  it("says nothing of another key", () => {
    unsubscribe = subscribeRememberedDemographics(onChange);

    changeInAnotherTab("other");

    expect(onChange).not.toHaveBeenCalled();
  });

  it("stops when it is left", () => {
    subscribeRememberedDemographics(onChange)();

    notifyRememberedDemographics();
    changeInAnotherTab(null);

    expect(onChange).not.toHaveBeenCalled();
  });
});
