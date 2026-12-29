import { afterEach, describe, expect, it, vi } from "vitest";

import { downloadBlob } from "./downloadBlob";

describe("downloadBlob()", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("presses a link in the page to the file, and lets the address go only much later", () => {
    vi.useFakeTimers();

    const blob = new Blob(["x"], { type: "image/png" });
    const createObjectURL = vi.fn(() => "blob:file");
    const revokeObjectURL = vi.fn();
    const pressed: unknown[] = [];

    vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL });
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      pressed.push([this.isConnected, this.download, this.href]);
    });

    downloadBlob("card.png", blob);

    expect(createObjectURL).toHaveBeenCalledWith(blob);
    expect(pressed).toEqual([[true, "card.png", "blob:file"]]);
    expect(document.querySelector("a")).toBeNull();

    vi.advanceTimersByTime(39_999);

    expect(revokeObjectURL).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);

    expect(revokeObjectURL).toHaveBeenCalledWith("blob:file");
  });
});
