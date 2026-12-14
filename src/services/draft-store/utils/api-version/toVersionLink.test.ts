import { describe, expect, it } from "vitest";
import { NO_SURVEY_API_FEATURES } from "@/constants/draft-store";

import { surveyToQuizDraft } from "@/services/draft-store/utils/api-import/surveyToQuizDraft";
import { toSurveyPayload } from "@/services/draft-store/utils/api-publish/toSurveyPayload";
import type { QuizDraft } from "@/types/quiz-draft";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { toVersionLink } from "./toVersionLink";
import { toNewId, VERSION_ID, withNewIds } from "./version.fixtures";

const NOW = new Date("2026-12-13T12:00:00.000Z");

const published = surveyToQuizDraft({ pl: identityQuiz }, "pl", NOW);
const version = surveyToQuizDraft({ pl: withNewIds(identityQuiz) }, "pl", NOW);

const payloadOf = (draft: QuizDraft) => {
  const built = toSurveyPayload(draft, NO_SURVEY_API_FEATURES);

  if (!built.ok) throw new Error("no payload");

  return built.payload;
};

describe("toVersionLink()", () => {
  describe("given a version that is a copy of the published quiz", () => {
    const link = toVersionLink(
      published,
      version,
      "draft-1",
      VERSION_ID,
      NO_SURVEY_API_FEATURES,
    );

    it("links the draft to the version", () => {
      expect(link).toMatchObject({
        draftId: "draft-1",
        surveyId: VERSION_ID,
        status: "draft",
        orphanedSurveyIds: [],
      });
    });

    it("says the version holds what the published quiz does, in the draft's ids", () => {
      expect(link?.sent).toEqual(payloadOf(published));
    });

    it("maps each id of the published quiz to the version's id at its place", () => {
      const [category] = published.categories;
      const [question] = published.questions;

      expect(link?.ids[category.id]).toBe(toNewId(category.id));
      expect(link?.questionIds[question.id]).toBe(toNewId(question.id));
    });
  });

  describe("given a version with a question more than the published quiz", () => {
    it("keeps the extra question under its own id, so a send removes it", () => {
      const extra = {
        ...version.questions[0],
        id: "e1e1e1e1-0000-4000-8000-000000000001",
        position: version.questions.length,
      };
      const link = toVersionLink(
        published,
        { ...version, questions: [...version.questions, extra] },
        "draft-1",
        VERSION_ID,
        NO_SURVEY_API_FEATURES,
      );

      expect(link?.questionIds[extra.id]).toBe(extra.id);
      expect(link?.sent?.questions.map(({ draftId }) => draftId)).toContain(
        extra.id,
      );
    });
  });

  describe("given a version in a language the API does not have", () => {
    it("gives nothing", () => {
      expect(
        toVersionLink(
          published,
          { ...version, languages: { default: "de", supported: ["de"] } },
          "draft-1",
          VERSION_ID,
          NO_SURVEY_API_FEATURES,
        ),
      ).toBeUndefined();
    });
  });
});
