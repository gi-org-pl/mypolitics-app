import { afterEach, describe, expect, it, vi } from "vitest";

import { downloadTextFile } from "./downloadTextFile";

describe("downloadTextFile", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  describe("given a name and a text", () => {
    it("presses a link in the page to the text, then lets the address go", () => {
      vi.useFakeTimers();
      const createObjectURL = vi.fn((_blob: Blob) => "blob:file");
      const revokeObjectURL = vi.fn();
      vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL });
      const click = vi
        .spyOn(HTMLAnchorElement.prototype, "click")
        .mockImplementation(function (this: HTMLAnchorElement) {
          expect(this.isConnected).toBe(true);
          expect(this.download).toBe("quiz.json");
          expect(this.href).toBe("blob:file");
        });

      downloadTextFile("quiz.json", "{}");

      expect(click).toHaveBeenCalledTimes(1);
      expect(document.querySelector("a")).toBeNull();
      expect(revokeObjectURL).not.toHaveBeenCalled();
      vi.runAllTimers();
      expect(revokeObjectURL).toHaveBeenCalledWith("blob:file");
      const blob = createObjectURL.mock.calls[0]?.[0];
      expect([blob?.type, blob?.size]).toEqual(["application/json", 2]);
    });
  });
});
