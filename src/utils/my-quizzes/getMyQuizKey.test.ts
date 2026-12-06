import { describe, expect, it } from "vitest";

import { getMyQuizKey } from "./getMyQuizKey";

describe("getMyQuizKey()", () => {
  describe("given a quiz of the account and its copy in this browser", () => {
    it("tells them apart", () => {
      expect(getMyQuizKey({ source: "account", id: "a1" })).toBe("account-a1");
      expect(getMyQuizKey({ source: "device", id: "a1" })).toBe("device-a1");
    });
  });
});
