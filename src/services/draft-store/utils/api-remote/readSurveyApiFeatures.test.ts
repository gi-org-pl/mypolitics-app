import { beforeEach, describe, expect, it, vi } from "vitest";

import { SURVEY_API_FEATURE_VERSIONS } from "@/constants/draft-store";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { createAccountHttp } from "@/utils/vitest/auth/createAccountHttp";

import { readSurveyApiFeatures } from "./readSurveyApiFeatures";

vi.mock("@/constants/draft-store", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("@/constants/draft-store")>();

  return {
    ...original,
    SURVEY_API_FEATURE_VERSIONS: {
      orientationTypes: undefined,
      editorKeys: undefined,
    },
  };
});

const versions = SURVEY_API_FEATURE_VERSIONS as Record<
  string,
  string | undefined
>;

const setup = (status: number, data?: unknown) => {
  const urls: string[] = [];
  const http = createAccountHttp(async (config) => {
    urls.push(String(config.url));

    return createApiReply(status, data)(config);
  });

  return { http, urls };
};

describe("readSurveyApiFeatures()", () => {
  beforeEach(() => {
    versions.orientationTypes = "4.72.0";
    versions.editorKeys = "4.73.0";
  });

  it("asks the status endpoint at the API's origin", async () => {
    const { http, urls } = setup(200, { status: "OK", version: "4.72.0" });

    await readSurveyApiFeatures(http);

    expect(urls).toEqual(["https://api.mypolitics.test/"]);
  });

  it("given a version that has every feature, then every feature counts", async () => {
    const { http } = setup(200, { status: "OK", version: "4.73.2" });

    await expect(readSurveyApiFeatures(http)).resolves.toEqual({
      orientationTypes: true,
      editorKeys: true,
    });
  });

  it("given a version between the releases, then only the earlier feature counts", async () => {
    const { http } = setup(200, { status: "OK", version: "4.72.5" });

    await expect(readSurveyApiFeatures(http)).resolves.toEqual({
      orientationTypes: true,
      editorKeys: false,
    });
  });

  it("given a feature that is not released yet, then it does not count on any version", async () => {
    versions.editorKeys = undefined;
    const { http } = setup(200, { status: "OK", version: "9.0.0" });

    await expect(readSurveyApiFeatures(http)).resolves.toEqual({
      orientationTypes: true,
      editorKeys: false,
    });
  });

  it.each([
    ["an answer without a version", 200, { status: "OK" }],
    ["a server error", 500, undefined],
  ])("given %s, then no feature counts", async (_case, status, data) => {
    const { http } = setup(status, data);

    await expect(readSurveyApiFeatures(http)).resolves.toEqual({
      orientationTypes: false,
      editorKeys: false,
    });
  });
});
