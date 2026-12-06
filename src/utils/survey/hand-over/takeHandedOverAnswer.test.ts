import { afterEach, describe, expect, it, vi } from "vitest";

import { getHandedOverAnswerKey } from "./getHandedOverAnswerKey";
import { takeHandedOverAnswer } from "./takeHandedOverAnswer";

describe("takeHandedOverAnswer()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    sessionStorage.clear();
  });

  describe("given an answer handed over to the quiz", () => {
    it("returns it once and removes the record", () => {
      sessionStorage.setItem(getHandedOverAnswerKey("project"), "answer");

      expect(takeHandedOverAnswer("project")).toBe("answer");
      expect(sessionStorage.getItem(getHandedOverAnswerKey("project"))).toBe(
        null,
      );
      expect(takeHandedOverAnswer("project")).toBeUndefined();
    });

    it("leaves the answers of other quizzes where they are", () => {
      sessionStorage.setItem(getHandedOverAnswerKey("other"), "answer");

      expect(takeHandedOverAnswer("project")).toBeUndefined();
      expect(sessionStorage.getItem(getHandedOverAnswerKey("other"))).toBe(
        "answer",
      );
    });

    it("gives nothing for an empty record, and removes it", () => {
      sessionStorage.setItem(getHandedOverAnswerKey("project"), "");

      expect(takeHandedOverAnswer("project")).toBeUndefined();
      expect(sessionStorage.length).toBe(0);
    });
  });

  describe("given a quiz without a project", () => {
    it("gives nothing", () => {
      expect(takeHandedOverAnswer(undefined)).toBeUndefined();
    });
  });

  describe("when the browser refuses storage", () => {
    it("gives nothing", () => {
      vi.stubGlobal("sessionStorage", undefined);

      expect(takeHandedOverAnswer("project")).toBeUndefined();
    });
  });
});
