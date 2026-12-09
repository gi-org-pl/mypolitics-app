import { afterEach, describe, expect, it } from "vitest";
import { createStore } from "zustand";

import type { SurveySession } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { getHandedOverAnswerKey } from "./getHandedOverAnswerKey";
import { takeHandedOverAnswerInto } from "./takeHandedOverAnswerInto";

const survey = createSurvey({ projectId: "project" });

const createSessionStore = () =>
  createStore<SurveySession>()(() => createSession(survey));

describe("takeHandedOverAnswerInto()", () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  describe("given an answer handed over to the quiz", () => {
    it("saves it in the session of the store and removes the record", () => {
      const store = createSessionStore();

      sessionStorage.setItem(getHandedOverAnswerKey("project"), "q1-agree");

      expect(takeHandedOverAnswerInto(store, survey)).toBe(store);
      expect(store.getState().entries).toEqual([
        { questionId: "q1", answerId: "q1-agree" },
      ]);
      expect(sessionStorage.length).toBe(0);
    });
  });

  describe("given nothing handed over", () => {
    it("leaves the session of the store as it was", () => {
      const store = createSessionStore();
      const session = store.getState();

      takeHandedOverAnswerInto(store, survey);

      expect(store.getState()).toBe(session);
    });
  });
});
