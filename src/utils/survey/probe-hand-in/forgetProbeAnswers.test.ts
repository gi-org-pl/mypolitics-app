import { afterEach, describe, expect, it } from "vitest";

import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { forgetProbeAnswers } from "./forgetProbeAnswers";

describe("forgetProbeAnswers()", () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  describe("given answers in the page and in its storage", () => {
    it("leaves none in either, and gives the next answers a new session", () => {
      const probe = createProbeSurvey({ id: crypto.randomUUID() });
      const store = getSurveySessionStore(probe);

      store.setState(createStartedSession(probe, 2), true);

      const { id } = store.getState();

      expect(JSON.stringify({ ...localStorage })).toContain(probe.id);

      forgetProbeAnswers(probe);

      expect(store.getState().entries).toEqual([]);
      expect(store.getState().id).not.toBe(id);
      expect(JSON.stringify({ ...localStorage })).not.toContain(probe.id);
      expect(JSON.stringify({ ...sessionStorage })).not.toContain(probe.id);
    });
  });
});
