import axios, {
  type AxiosAdapter,
  AxiosHeaders,
  type AxiosInstance,
} from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MOCK_RESULT_STORAGE_KEY_PREFIX } from "@/constants/quiz-mocks";
import { apiClient } from "@/services/api/client/apiClient";
import { createResult } from "@/services/api/client/createResult";
import { getLatestSurvey } from "@/services/api/client/getLatestSurvey";
import { getResult } from "@/services/api/client/getResult";
import { readProject } from "@/services/api/utils/project/readProject";
import { MOCK_IDS } from "@/services/api/utils/quiz-bundle/legacyQuiz.fixtures";
import { readSurvey } from "@/services/api/utils/survey/readSurvey";
import type { MockedQuizSource } from "@/types/quiz-mock";
import type { TextStorage } from "@/types/storage";
import {
  CreateResultOutcome,
  ResultLoadStatus,
  SurveyLoadStatus,
} from "@/types/survey";
import { createMemoryStorage } from "@/utils/storage/createMemoryStorage";
import { createApiReply } from "@/utils/vitest/api/createApiReply";

import { createMockAdapter } from "./createMockAdapter";
import {
  MOCK_SECTION_IDS,
  mockedQuizSource,
  quizBundle,
} from "./quizBundle.fixtures";

const SESSION_ID = "3f0c2a52-0c43-4a3b-9a55-1f6c2f1f0b7e";
const OTHER_SURVEY_ID = "60beb898-a4e4-4160-88c4-07a9931ab499";
const resultInput = {
  surveyId: MOCK_IDS.survey,
  sessionId: SESSION_ID,
  prioritizedCategories: [],
  answers: [
    {
      questionId: MOCK_IDS.firstQuestion,
      answerId: MOCK_IDS.firstQuestionAnswers[0],
    },
  ],
};

const createClient = (adapter: AxiosAdapter): AxiosInstance =>
  axios.create({ adapter, validateStatus: () => true });

describe("createMockAdapter", () => {
  let realAdapter: ReturnType<typeof vi.fn<AxiosAdapter>>;
  let storage: TextStorage;
  let client: AxiosInstance;

  beforeEach(() => {
    realAdapter = vi.fn<AxiosAdapter>(createApiReply(200, "from the API"));
    storage = createMemoryStorage();
    client = createClient(
      createMockAdapter(realAdapter, { testowy: mockedQuizSource }, storage),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("given a request for the project of a mock quiz", () => {
    it("answers with the project, and the API is not asked", async () => {
      const { status, data } = await client.get(
        `/v1/project/${MOCK_IDS.project}`,
      );

      expect(status).toBe(200);
      expect(readProject(data, MOCK_IDS.project)).toEqual({
        status: SurveyLoadStatus.Ready,
        project: {
          id: MOCK_IDS.project,
          latestSurveyId: MOCK_IDS.survey,
          totalSolvedSurveys: 0,
        },
      });
      expect(realAdapter).not.toHaveBeenCalled();
    });
  });

  describe("given a request for the survey of a mock quiz", () => {
    it("answers in Polish with the survey the app reads", async () => {
      const { status, data } = await client.get(
        `/v1/survey/${MOCK_IDS.survey.toUpperCase()}`,
        { params: { lang: "pl" } },
      );

      expect(status).toBe(200);
      expect(data.id).toBe(MOCK_IDS.survey);
      expect(readSurvey(data, [], MOCK_IDS.survey, "pl").status).toBe(
        SurveyLoadStatus.Ready,
      );
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("answers at the slug of the quiz too, with that slug on the survey", async () => {
      const { status, data } = await client.get("/v1/survey/Testowy");

      expect(status).toBe(200);
      expect(data).toMatchObject({ id: MOCK_IDS.survey, slugs: ["testowy"] });
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("answers without a language with the survey too", async () => {
      expect((await client.get(`/v1/survey/${MOCK_IDS.survey}`)).status).toBe(
        200,
      );
    });

    it("refuses a language the quiz is not written in, as the API does", async () => {
      const { status, data } = await client.get(
        `/v1/survey/${MOCK_IDS.survey}`,
        { params: { lang: "en" } },
      );

      expect(status).toBe(400);
      expect(data).toMatchObject({
        statusCode: 400,
        context: { language: "en", survey: MOCK_IDS.survey },
      });
    });
  });

  describe("given a request for the result sections of a mock quiz", () => {
    it("answers with the sections of its bundle, in Polish", async () => {
      const { status, data } = await client.get(
        `/v1/survey/${MOCK_IDS.survey}/result-sections`,
        { params: { lang: "pl" } },
      );

      expect(status).toBe(200);
      expect(data).toMatchObject([
        {
          id: MOCK_SECTION_IDS[0],
          type: "header",
          copies: [{ key: "label.link", value: "Program" }],
        },
        { id: MOCK_SECTION_IDS[1], type: "single_axis" },
      ]);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("refuses a language the quiz is not written in", async () => {
      expect(
        (
          await client.get(`/v1/survey/${MOCK_IDS.survey}/result-sections`, {
            params: { lang: "en" },
          })
        ).status,
      ).toBe(400);
    });
  });

  describe("given a mock quiz that is asked for again", () => {
    it("loads its bundle once", async () => {
      const load = vi.fn(mockedQuizSource.load);
      const mocked = createClient(
        createMockAdapter(realAdapter, {
          testowy: { ...mockedQuizSource, load },
        }),
      );

      await mocked.get(`/v1/project/${MOCK_IDS.project}`);
      await mocked.get(`/v1/survey/${MOCK_IDS.survey}`);

      expect(load).toHaveBeenCalledOnce();
    });
  });

  describe("given a mock quiz whose bundle cannot be read", () => {
    const broken: MockedQuizSource = {
      ...mockedQuizSource,
      load: async () => ({ ...quizBundle, axes: null }),
    };

    it("answers as a failed API", async () => {
      const mocked = createClient(
        createMockAdapter(realAdapter, { broken }, storage),
      );

      expect((await mocked.get(`/v1/survey/${MOCK_IDS.survey}`)).status).toBe(
        500,
      );
      expect((await mocked.post("/v1/result", resultInput)).status).toBe(500);
      expect(realAdapter).not.toHaveBeenCalled();
    });
  });

  describe("given a request about anything that is not mocked", () => {
    it("hands it to the real adapter", async () => {
      const requests = [
        client.get(`/v1/project/${OTHER_SURVEY_ID}`),
        client.get(`/v1/survey/${OTHER_SURVEY_ID}`),
        client.get("/v1/survey/inny-quiz"),
        client.get("/v1/project/testowy"),
        client.get(`/v1/survey/${OTHER_SURVEY_ID}/result-sections`),
        client.get(`/v1/result/${SESSION_ID}`),
        client.post("/v1/result", {
          ...resultInput,
          surveyId: OTHER_SURVEY_ID,
        }),
        client.post("/v1/result", "not JSON"),
        client.post("/v1/result", { surveyId: MOCK_IDS.survey }),
        client.get("/v1/answers"),
        client.delete(`/v1/survey/${MOCK_IDS.survey}`),
      ];

      const replies = await Promise.all(requests);

      expect(replies.map(({ data }) => data)).toEqual(
        requests.map(() => "from the API"),
      );
      expect(realAdapter).toHaveBeenCalledTimes(requests.length);
    });
  });

  describe("given a result handed in for a mock quiz", () => {
    it("reads a body that is not text yet as well", async () => {
      const adapter = createMockAdapter(
        realAdapter,
        { testowy: mockedQuizSource },
        storage,
      );

      const { status } = await adapter({
        headers: new AxiosHeaders(),
        method: "post",
        url: "/v1/result",
        data: resultInput,
      });

      expect(status).toBe(201);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("creates it without the API, calculated at once", async () => {
      const { status, data } = await client.post("/v1/result", resultInput);

      expect(status).toBe(201);
      expect(data).toMatchObject({
        id: SESSION_ID,
        surveyId: MOCK_IDS.survey,
        answers: resultInput.answers,
      });
      expect(data.results.orientations).toHaveLength(4);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("answers a read of it with the result", async () => {
      const created = (await client.post("/v1/result", resultInput)).data;
      const { status, data } = await client.get(
        `/v1/result/${SESSION_ID.toUpperCase()}`,
      );

      expect(status).toBe(200);
      expect(data).toEqual(created);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("refuses a second result with the same session, as the API does", async () => {
      await client.post("/v1/result", resultInput);

      const { status, data } = await client.post("/v1/result", resultInput);

      expect(status).toBe(409);
      expect(data).toMatchObject({ statusCode: 409 });
    });

    it("keeps it in the storage it is given, so that a reload still finds it", async () => {
      await client.post("/v1/result", resultInput);

      expect(
        storage.getItem(MOCK_RESULT_STORAGE_KEY_PREFIX + SESSION_ID),
      ).not.toBeNull();

      const reloaded = createClient(
        createMockAdapter(realAdapter, { testowy: mockedQuizSource }, storage),
      );

      expect((await reloaded.get(`/v1/result/${SESSION_ID}`)).status).toBe(200);
      expect(realAdapter).not.toHaveBeenCalled();
    });
  });

  describe("given no storage", () => {
    it("keeps the results in the storage the browser's tabs share", async () => {
      localStorage.clear();

      const mocked = createClient(
        createMockAdapter(realAdapter, { testowy: mockedQuizSource }),
      );

      await mocked.post("/v1/result", resultInput);

      expect(
        localStorage.getItem(MOCK_RESULT_STORAGE_KEY_PREFIX + SESSION_ID),
      ).not.toBeNull();
      localStorage.clear();
    });

    it("keeps them in memory when the browser refuses its storage", async () => {
      vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
        throw new Error("Access denied");
      });

      const mocked = createClient(
        createMockAdapter(realAdapter, { testowy: mockedQuizSource }),
      );

      expect((await mocked.post("/v1/result", resultInput)).status).toBe(201);
      expect((await mocked.get(`/v1/result/${SESSION_ID}`)).status).toBe(200);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("keeps them in memory when a write to the browser's storage fails", async () => {
      vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
        throw new Error("Quota exceeded");
      });

      const mocked = createClient(
        createMockAdapter(realAdapter, { testowy: mockedQuizSource }),
      );

      expect((await mocked.post("/v1/result", resultInput)).status).toBe(201);
      expect((await mocked.get(`/v1/result/${SESSION_ID}`)).status).toBe(200);
      expect(realAdapter).not.toHaveBeenCalled();
    });
  });

  describe("given the app's own client", () => {
    let defaultAdapter: typeof apiClient.defaults.adapter;

    beforeEach(() => {
      defaultAdapter = apiClient.defaults.adapter;
      apiClient.defaults.adapter = createMockAdapter(
        realAdapter,
        { testowy: mockedQuizSource },
        storage,
      );
    });

    afterEach(() => {
      apiClient.defaults.adapter = defaultAdapter;
    });

    it("reads the quiz of the mock project, in English asked again without the language", async () => {
      const result = await getLatestSurvey(MOCK_IDS.project, "en");

      expect(result.status).toBe(SurveyLoadStatus.Ready);
      expect(
        result.status === SurveyLoadStatus.Ready && result.survey.questions,
      ).toHaveLength(2);
      expect(realAdapter).not.toHaveBeenCalled();
    });

    it("hands the answers in and reads the calculated result", async () => {
      expect(await createResult(resultInput)).toBe(CreateResultOutcome.Stored);
      expect(await createResult(resultInput)).toBe(CreateResultOutcome.Stored);

      const read = await getResult(SESSION_ID);

      expect(read).toMatchObject({
        status: ResultLoadStatus.Ready,
        result: {
          id: SESSION_ID,
          isCalculated: true,
          surveyId: MOCK_IDS.survey,
        },
      });
      expect(realAdapter).not.toHaveBeenCalled();
    });
  });
});
