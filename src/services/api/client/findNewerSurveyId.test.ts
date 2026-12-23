import { afterEach, describe, expect, it, vi } from "vitest";

import type { ProjectSurvey } from "@/types/project";
import { SurveyLoadStatus } from "@/types/survey";

import { findNewerSurveyId } from "./findNewerSurveyId";
import { getProject } from "./getProject";

vi.mock("./getProject");

const TAKEN = {
  id: "v2",
  projectId: "p1",
  createdAt: "2026-02-01T10:00:00.000Z",
};
const EARLIER = { id: "v1", createdAt: "2026-01-01T10:00:00.000Z" };
const LATER = { id: "v3", createdAt: "2026-03-01T10:00:00.000Z" };

const getProjectMock = vi.mocked(getProject);

const mockPublished = (publishedSurveys?: ProjectSurvey[]) =>
  getProjectMock.mockResolvedValue({
    status: SurveyLoadStatus.Ready,
    project: { id: TAKEN.projectId, publishedSurveys },
  });

describe("findNewerSurveyId()", () => {
  afterEach(() => vi.resetAllMocks());

  describe("given a quiz that a later version took the place of", () => {
    it("finds that version, by the project of the quiz", async () => {
      const options = { timeoutMs: 100 };

      mockPublished([LATER]);

      expect(await findNewerSurveyId(TAKEN, options)).toBe(LATER.id);
      expect(getProjectMock).toHaveBeenCalledWith(TAKEN.projectId, options);
    });

    it("finds the last one of several", async () => {
      mockPublished([
        EARLIER,
        LATER,
        { id: "v4", createdAt: "2026-04-01T10:00:00.000Z" },
      ]);

      expect(await findNewerSurveyId(TAKEN)).toBe("v4");
    });
  });

  describe("given a quiz that no later version took the place of", () => {
    it.each<[string, ProjectSurvey[] | undefined]>([
      ["the quiz is still published", [TAKEN]],
      ["the quiz is still published next to a later one", [TAKEN, LATER]],
      ["only an earlier version is left", [EARLIER]],
      ["nothing is published", []],
      ["the API does not say what is published", undefined],
    ])("finds nothing when %s", async (_, publishedSurveys) => {
      mockPublished(publishedSurveys);

      expect(await findNewerSurveyId(TAKEN)).toBeUndefined();
    });
  });

  describe("given a quiz that cannot be placed", () => {
    it("asks for nothing without a project", async () => {
      expect(
        await findNewerSurveyId({ ...TAKEN, projectId: undefined }),
      ).toBeUndefined();
      expect(getProjectMock).not.toHaveBeenCalled();
    });

    it("finds nothing when it is not known when the quiz was made", async () => {
      mockPublished([LATER]);

      expect(
        await findNewerSurveyId({ ...TAKEN, createdAt: undefined }),
      ).toBeUndefined();
    });

    it.each([SurveyLoadStatus.Failed, SurveyLoadStatus.NotFound])(
      "finds nothing when the reading of the project ends %s",
      async (status) => {
        getProjectMock.mockResolvedValue({ status });

        expect(await findNewerSurveyId(TAKEN)).toBeUndefined();
      },
    );
  });
});
