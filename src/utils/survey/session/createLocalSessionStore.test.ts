import { afterEach, describe, expect, it } from "vitest";

import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { createLocalSessionStore } from "./createLocalSessionStore";
import { getSessionStorageKey } from "./getSessionStorageKey";

describe("createLocalSessionStore()", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given a quiz", () => {
    it("holds a brand-new session of the quiz, in its first phase", () => {
      const survey = createSurvey();
      const session = createLocalSessionStore(survey).getState();

      expect(session.surveyId).toBe(survey.id);
      expect(session.phase).toBe("category-select");
      expect(session.entries).toEqual([]);
    });

    it("gives a session of its own every time it is called", () => {
      const survey = createSurvey();
      const first = createLocalSessionStore(survey);
      const second = createLocalSessionStore(survey);

      expect(first).not.toBe(second);
      expect(first.getState().id).not.toBe(second.getState().id);
    });

    it("keeps a change in memory, and writes nothing to the storage of the tab", () => {
      const survey = createSurvey();
      const store = createLocalSessionStore(survey);

      store.setState({ phase: "questions" });

      expect(store.getState().phase).toBe("questions");
      expect(sessionStorage.length).toBe(0);
      expect(localStorage.length).toBe(0);
      expect(
        sessionStorage.getItem(getSessionStorageKey(survey.id)),
      ).toBeNull();
    });

    it("ignores a record of the same quiz stored in the tab", () => {
      const survey = createSurvey();

      for (const storage of [sessionStorage, localStorage]) {
        storage.setItem(
          getSessionStorageKey(survey.id),
          JSON.stringify({ state: { phase: "demographics" }, version: 1 }),
        );
      }

      expect(createLocalSessionStore(survey).getState().phase).toBe(
        "category-select",
      );
    });
  });
});
