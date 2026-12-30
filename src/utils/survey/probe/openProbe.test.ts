import { afterEach, describe, expect, it } from "vitest";

import { getSurveySessionStore } from "@/utils/survey/session/getSurveySessionStore";
import { createProbeSurvey } from "@/utils/vitest/survey/createProbeSurvey";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { openProbe } from "./openProbe";

describe("openProbe()", () => {
  afterEach(() => {
    localStorage.clear();
  });

  describe("given a survey the taker came back to", () => {
    it("opens its last question in its own session", () => {
      const probe = createProbeSurvey({ id: crypto.randomUUID() });
      const store = getSurveySessionStore(probe);

      store.setState(createStartedSession(probe, 3), true);
      openProbe(probe);

      expect(store.getState().phase).toBe("questions");
      expect(store.getState().entries).toHaveLength(2);
    });
  });

  describe("given a survey that is on screen already", () => {
    it("takes nothing back", () => {
      const probe = createProbeSurvey({ id: crypto.randomUUID() });
      const store = getSurveySessionStore(probe);

      store.setState(createStartedSession(probe, 1), true);
      openProbe(probe);
      openProbe(probe);

      expect(store.getState().entries).toHaveLength(1);
    });
  });
});
