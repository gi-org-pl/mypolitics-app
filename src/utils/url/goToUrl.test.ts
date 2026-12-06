import { afterEach, describe, expect, it, vi } from "vitest";

import { goToUrl } from "./goToUrl";

describe("goToUrl()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("given an address", () => {
    it("has the browser load it", () => {
      const assign = vi.fn();
      vi.stubGlobal("location", { assign });

      goToUrl("https://api.mypolitics.test/api/v1/session/google");

      expect(assign).toHaveBeenCalledWith(
        "https://api.mypolitics.test/api/v1/session/google",
      );
    });
  });
});
