import axios, { AxiosError } from "axios";
import { afterEach, describe, expect, it } from "vitest";

import { createApiError } from "@/utils/vitest/api/createApiError";
import { createApiReply } from "@/utils/vitest/api/createApiReply";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { getQuizCatalogueSnapshot } from "./getQuizCatalogueSnapshot";

const realAdapter = axios.defaults.adapter;

describe("getQuizCatalogueSnapshot()", () => {
  afterEach(() => {
    axios.defaults.adapter = realAdapter;
  });

  describe("given the file of the build", () => {
    it("gives its quizzes as they were written", async () => {
      const quizzes = getPreparedQuizEntries();

      axios.defaults.adapter = createApiReply(
        200,
        JSON.parse(JSON.stringify(quizzes)),
      );

      await expect(getQuizCatalogueSnapshot()).resolves.toEqual(quizzes);
    });
  });

  describe("given no list in the file, or no file", () => {
    it.each([
      ["a build that could not read the list", createApiReply(200, null)],
      ["a page in its place", createApiReply(200, "<!doctype html>")],
      ["a file of an older app", createApiReply(200, [{ slug: "a" }])],
      ["no file", createApiReply(404)],
      ["no reply", createApiError(AxiosError.ERR_NETWORK)],
    ])("gives nothing (%s)", async (_, adapter) => {
      axios.defaults.adapter = adapter;

      await expect(getQuizCatalogueSnapshot()).resolves.toBeUndefined();
    });
  });
});
