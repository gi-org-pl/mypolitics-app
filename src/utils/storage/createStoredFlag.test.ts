import { beforeEach, describe, expect, it, vi } from "vitest";

import { createStoredFlag } from "./createStoredFlag";

describe("createStoredFlag()", () => {
  beforeEach(() => localStorage.clear());

  it("is no until it is set, and stays set in the browser", () => {
    expect(createStoredFlag("flag").get()).toBe(false);

    createStoredFlag("flag").set(true);

    expect(createStoredFlag("flag").get()).toBe(true);
  });

  it("tells of a change until it is asked not to", () => {
    const flag = createStoredFlag("flag");
    const onChange = vi.fn();
    const stop = flag.subscribe(onChange);

    flag.set(true);
    window.dispatchEvent(new StorageEvent("storage", { key: "flag" }));
    window.dispatchEvent(new StorageEvent("storage", { key: "other" }));
    stop();
    flag.set(false);

    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
