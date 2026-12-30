import { describe, expect, it } from "vitest";

import { createSession } from "@/utils/survey/session/createSession";
import { createStartedSession } from "@/utils/vitest/survey/createStartedSession";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import { showSessionCheckpoint } from "./showSessionCheckpoint";
import { turnSessionCheckpointsOff } from "./turnSessionCheckpointsOff";
import { turnSessionCheckpointsOn } from "./turnSessionCheckpointsOn";

describe("turnSessionCheckpointsOn()", () => {
  const survey = createSurvey();

  describe("when checkpoints are off", () => {
    it.each([
      ["category select", createSession(survey)],
      ["a question", createStartedSession(survey, 2)],
    ])("turns them on and stays on %s", (_, session) => {
      expect(
        turnSessionCheckpointsOn(
          survey,
          turnSessionCheckpointsOff(survey, session),
        ),
      ).toEqual({ ...session, areCheckpointsOff: false });
    });

    it("keeps the card that was passed as shown and does not return to it", () => {
      const onCard = showSessionCheckpoint(
        survey,
        createStartedSession(survey, 2),
        "card",
      );
      const session = turnSessionCheckpointsOn(
        survey,
        turnSessionCheckpointsOff(survey, onCard),
      );

      expect(session.phase).toBe("questions");
      expect(session.checkpointRecord.cardsShown).toEqual(["card"]);
    });
  });

  describe("when checkpoints are on already", () => {
    it("changes nothing", () => {
      const session = createStartedSession(survey, 2);

      expect(turnSessionCheckpointsOn(survey, session)).toBe(session);
    });
  });
});
