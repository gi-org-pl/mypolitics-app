import { afterEach, describe, expect, it, vi } from "vitest";

import { canWriteStorage } from "./canWriteStorage";
import { getSafeLocalStorage } from "./getSafeLocalStorage";

describe("canWriteStorage()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("is true for a storage that keeps a write, and leaves nothing in it", () => {
    expect(canWriteStorage(getSafeLocalStorage())).toBe(true);
    expect(localStorage).toHaveLength(0);
  });

  it("is false when a write is refused", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });

    expect(canWriteStorage(getSafeLocalStorage())).toBe(false);
  });

  it("is false without a storage", () => {
    expect(canWriteStorage(undefined)).toBe(false);
  });
});
