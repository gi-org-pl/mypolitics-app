import type { AxiosAdapter } from "axios";
import { describe, expect, it } from "vitest";

import { toCopyFingerprint } from "@/services/draft-store/utils/account-sync/toCopyFingerprint";
import type { PublicationLink, SurveyPayload } from "@/types/survey-publish";
import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { routeRequests } from "@/utils/vitest/api/routeRequests";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { toBrokenOffLink } from "./toBrokenOffLink";

const toPayload = (title: string): SurveyPayload => ({
  fields: {
    title: { pl: title },
    description: { pl: "Opis" },
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: 1,
    supportedLanguages: ["pl"],
    defaultLanguage: "pl",
  },
  categories: [],
  orientations: [],
  questions: [],
  axes: [],
  sections: [],
});

const ATTEMPT = toPayload("Nowy tytuł");
const LINK: PublicationLink = {
  draftId: "d1",
  surveyId: "s1",
  status: "draft",
  isPublic: false,
  sent: toPayload("Tytuł"),
  ids: {},
  questionIds: {},
  sectionIds: {},
  orphanedSurveyIds: [],
  fingerprint: "before",
};
const SURVEY = { id: "s1", status: "DRAFT", title: "Nowy tytuł" };

const breakOff = (survey: AxiosAdapter) =>
  toBrokenOffLink(
    createAccountHttp(
      routeRequests({
        "GET /v1/survey/s1": survey,
        "GET /v1/survey/s1/result-sections": createApiReply(200, []),
      }),
    ),
    LINK,
    ATTEMPT,
  );

describe("toBrokenOffLink()", () => {
  describe("given a copy the API answers", () => {
    it("remembers what was being written and the copy as it was left", async () => {
      await expect(breakOff(createApiReply(200, SURVEY))).resolves.toEqual({
        ...LINK,
        attempt: ATTEMPT,
        fingerprint: toCopyFingerprint(SURVEY, []),
      });
    });
  });

  describe("given a copy that cannot be read", () => {
    it("keeps the fingerprint known before the write", async () => {
      await expect(breakOff(createApiError("ERR_NETWORK"))).resolves.toEqual({
        ...LINK,
        attempt: ATTEMPT,
      });
    });
  });

  describe("given a copy that is gone from the API", () => {
    it("leaves nothing to go on from", async () => {
      await expect(breakOff(createApiReply(404))).resolves.toEqual({
        ...LINK,
        sent: null,
      });
    });
  });
});
