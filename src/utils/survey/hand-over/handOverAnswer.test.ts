import { afterEach, describe, expect, it, vi } from "vitest";

import { getHandedOverAnswerKey } from "./getHandedOverAnswerKey";
import { handOverAnswer } from "./handOverAnswer";

describe("handOverAnswer()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  describe("when an answer is handed over", () => {
    it("keeps it in the storage of the tab under the quiz's key", () => {
      handOverAnswer("project", "answer");

      expect(sessionStorage.getItem(getHandedOverAnswerKey("project"))).toBe(
        "answer",
      );
    });

    it("replaces an answer handed over earlier", () => {
      handOverAnswer("project", "first");
      handOverAnswer("project", "second");

      expect(sessionStorage.getItem(getHandedOverAnswerKey("project"))).toBe(
        "second",
      );
    });
  });

  describe("when the browser refuses storage", () => {
    it("drops the answer without throwing", () => {
      vi.stubGlobal("sessionStorage", undefined);

      expect(() => handOverAnswer("project", "answer")).not.toThrow();
    });
  });
});
