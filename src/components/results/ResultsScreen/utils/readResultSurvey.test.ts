import { afterEach, describe, expect, it, vi } from "vitest";

import { QUIZ_EXTRAS_TIMEOUT_MS } from "@/constants/api";
import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getSurvey } from "@/services/api/client/getSurvey";
import { type SurveyLoadResult, SurveyLoadStatus } from "@/types/survey";
import { getQuizAddress } from "@/utils/quiz-slugs/getQuizAddress";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";
import { createSurveyResult } from "@/utils/vitest/survey/createSurveyResult";

import { readResultSurvey } from "./readResultSurvey";

vi.mock("@/services/api/client/getLatestSurvey");
vi.mock("@/services/api/client/getSurvey");

const SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";
const RESULT = createSurveyResult({ isCalculated: true, surveyId: SURVEY_ID });

const getSurveyMock = vi.mocked(getSurvey);
const getLatestSurveyMock = vi.mocked(getLatestSurvey);
const { signal } = new AbortController();

describe("readResultSurvey()", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("given a result that names its survey", () => {
    it("asks for exactly that survey, in the given language", async () => {
      getSurveyMock.mockResolvedValue({ status: SurveyLoadStatus.Failed });

      await readResultSurvey(RESULT, "en", signal);

      expect(getSurveyMock).toHaveBeenCalledTimes(1);
      expect(getSurveyMock).toHaveBeenCalledWith(SURVEY_ID, "en", { signal });
    });

    it("answers with the survey when it is read", async () => {
      const survey = createSurvey({ id: SURVEY_ID });

      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey,
      });

      expect(await readResultSurvey(RESULT, "pl", signal)).toBe(survey);
      expect(getLatestSurveyMock).not.toHaveBeenCalled();
    });

    it.each([[SurveyLoadStatus.NotFound], [SurveyLoadStatus.Failed]] as const)(
      "answers with nothing when the survey cannot be read: %s",
      async (status) => {
        getSurveyMock.mockResolvedValue({ status });

        expect(await readResultSurvey(RESULT, "pl", signal)).toBeUndefined();
      },
    );
  });

  describe("given a result of a version a newer one replaced", () => {
    const replaced = createSurvey({
      id: SURVEY_ID,
      projectId: "project",
      status: "NEWER_VERSION_PUBLISHED",
      name: "Stara wersja",
    });
    const current = createSurvey({
      id: "current",
      projectId: "project",
      status: "PUBLISHED",
      name: "Nowa wersja",
    });

    const read = (latest: Promise<SurveyLoadResult>) => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: replaced,
      });
      getLatestSurveyMock.mockReturnValue(latest);

      return readResultSurvey(RESULT, "pl", signal);
    };

    it.each([
      ["its main slug", { slugs: ["woda", "stary-adres"] }, "woda"],
      ["its identifier", { isOfficial: false }, "current"],
    ])(
      "is that version, at the address of the current one: %s",
      async (_, overrides, address) => {
        const survey = await read(
          Promise.resolve({
            status: SurveyLoadStatus.Ready,
            survey: { ...current, ...overrides },
          }),
        );

        expect(survey).toEqual({ ...replaced, address, tags: [] });
        expect(survey && getQuizAddress(survey)).toBe(address);
        expect(getLatestSurveyMock).toHaveBeenCalledWith("project", "pl", {
          signal,
        });
      },
    );

    it("has the tags of both versions", async () => {
      getSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...replaced, tags: ["world"] },
      });
      getLatestSurveyMock.mockResolvedValue({
        status: SurveyLoadStatus.Ready,
        survey: { ...current, tags: ["world", "funding-fm"] },
      });

      expect((await readResultSurvey(RESULT, "pl", signal))?.tags).toEqual([
        "world",
        "funding-fm",
      ]);
    });

    it.each<[string, SurveyLoadResult]>([
      ["cannot be read", { status: SurveyLoadStatus.Failed }],
      [
        "is not published",
        {
          status: SurveyLoadStatus.Ready,
          survey: { ...current, status: "REMOVED", slugs: ["woda"] },
        },
      ],
    ])("is as it was when the current one %s", async (_, latest) => {
      expect(await read(Promise.resolve(latest))).toBe(replaced);
    });

    it("does not wait long for the current one", async () => {
      vi.useFakeTimers();

      const reading = read(new Promise(() => {}));

      await vi.advanceTimersByTimeAsync(QUIZ_EXTRAS_TIMEOUT_MS);
      vi.useRealTimers();

      expect(await reading).toBe(replaced);
    });
  });

  describe("given a result that names no survey", () => {
    it("answers with nothing, and asks for nothing", async () => {
      expect(
        await readResultSurvey(
          createSurveyResult({ isCalculated: true }),
          "pl",
          signal,
        ),
      ).toBeUndefined();
      expect(getSurveyMock).not.toHaveBeenCalled();
    });
  });
});
