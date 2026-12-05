import { describe, expect, it } from "vitest";

import { SurveyResultState } from "@/types/survey";
import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";

import { debugSurvey } from "./debugSurvey.fixtures";
import { setSessionEntries } from "./setSessionEntries";

const ALL_ENTRIES = [
  { questionId: "q1", answerId: "q1-a1" },
  { questionId: "q2" },
  { questionId: "q3", answerId: "q3-a2" },
];

describe("setSessionEntries()", () => {
  describe("given an entry for every question", () => {
    it("takes them and moves on to demographics", () => {
      const session = setSessionEntries(
        debugSurvey,
        createStartedSession(debugSurvey),
        ALL_ENTRIES,
      );

      expect(session.entries).toEqual(ALL_ENTRIES);
      expect(session.phase).toBe("demographics");
    });
  });

  describe("given entries for the first questions", () => {
    it("opens the first question without one", () => {
      const session = setSessionEntries(
        debugSurvey,
        createStartedSession(debugSurvey, 3),
        ALL_ENTRIES.slice(0, 1),
      );

      expect(session.entries).toEqual(ALL_ENTRIES.slice(0, 1));
      expect(session.phase).toBe("questions");
    });
  });

  describe("given entries that do not fit the quiz", () => {
    it("stops at the first one that is not the next question or names an unknown answer", () => {
      const outOfOrder = setSessionEntries(
        debugSurvey,
        createStartedSession(debugSurvey),
        [ALL_ENTRIES[0], ALL_ENTRIES[2]],
      );
      const unknownAnswer = setSessionEntries(
        debugSurvey,
        createStartedSession(debugSurvey),
        [ALL_ENTRIES[0], { questionId: "q2", answerId: "nope" }],
      );

      expect(outOfOrder.entries).toEqual([ALL_ENTRIES[0]]);
      expect(unknownAnswer.entries).toEqual([ALL_ENTRIES[0]]);
    });
  });

  describe("given a session whose hand-in has started", () => {
    it.each([
      ["in the results calculation", { phase: "results-calculation" as const }],
      ["already handed in", { resultState: SurveyResultState.Created }],
      ["whose hand-in failed", { resultState: SurveyResultState.Failed }],
    ])("changes nothing when it is %s", (_, overrides) => {
      const session = {
        ...createStartedSession(debugSurvey, 3),
        ...overrides,
      };

      expect(setSessionEntries(debugSurvey, session, [])).toBe(session);
    });
  });

  describe("given a session in category select", () => {
    it("stays there while no entry is given", () => {
      const session = setSessionEntries(
        debugSurvey,
        createSession(debugSurvey),
        [],
      );

      expect(session.phase).toBe("category-select");
      expect(session.areCategoriesConfirmed).toBe(false);
    });

    it("leaves it with the picked categories confirmed once entries are given", () => {
      const session = setSessionEntries(
        debugSurvey,
        { ...createSession(debugSurvey), prioritizedCategoryIds: ["economy"] },
        ALL_ENTRIES,
      );

      expect(session.phase).toBe("demographics");
      expect(session.prioritizedCategoryIds).toEqual(["economy"]);
      expect(session.areCategoriesConfirmed).toBe(true);
    });
  });
});
