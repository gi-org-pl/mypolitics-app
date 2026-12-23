// @vitest-environment node
import { describe, expect, it, vi } from "vitest";

import { listedQuizzesLoader } from "@/services/api/listedQuizzesLoader";
import { getLegalMarkdown } from "@/utils/legal/getLegalMarkdown";
import { toListedQuizPage } from "@/utils/quiz-list/toListedQuizPage";
import { getLlmsTxt } from "@/utils/seo/getLlmsTxt";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";

import { loader as gdprLoader } from "./gdpr[.]md";
import { loader as llmsLoader } from "./llms[.]txt";
import { loader as privacyLoader } from "./privacy[.]md";
import { loader as termsLoader } from "./terms[.]md";

vi.mock("@/services/api/listedQuizzesLoader");

describe("the routes of the files for language models", () => {
  describe("given /llms.txt", () => {
    it("answers with the summary of the site and the listed quizzes as plain text", async () => {
      const quizzes = getPreparedQuizEntries().slice(-2);

      vi.mocked(listedQuizzesLoader).mockResolvedValue(quizzes);

      const response = await llmsLoader();

      expect(response.headers.get("Content-Type")).toBe(
        "text/plain; charset=utf-8",
      );
      expect(await response.text()).toBe(
        getLlmsTxt(quizzes.map(toListedQuizPage)),
      );
    });
  });

  describe.each([
    ["terms", termsLoader],
    ["privacy", privacyLoader],
    ["gdpr", gdprLoader],
  ] as const)("given /%s.md", (kind, loader) => {
    it("answers with the document as Markdown", async () => {
      const response = loader();

      expect(response.headers.get("Content-Type")).toBe(
        "text/markdown; charset=utf-8",
      );
      expect(await response.text()).toBe(getLegalMarkdown(kind));
    });
  });
});
