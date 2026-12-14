import { describe, expect, it } from "vitest";

import { QUIZ_IMAGE_URL_MIME } from "@/constants/quiz-draft";
import type { QuizDraft } from "@/types/quiz-draft";
import { setQuizImage } from "@/utils/quiz-draft/operations/setQuizImage";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";

import { toPulledDraft } from "./toPulledDraft";

const image = (id: string, uri: string) => ({
  id,
  uri,
  mime: QUIZ_IMAGE_URL_MIME,
  width: 1,
  height: 1,
});

const stored: QuizDraft = {
  ...createTestDraft(),
  revision: 7,
  source: { kind: "file", ref: "quiz.json", importedAt: "2026-12-01" },
  review: { note: "Popraw opis" },
};

const read: QuizDraft = {
  ...createTestDraft(),
  id: "survey-1",
  revision: 0,
  source: { kind: "api", ref: "survey-1", importedAt: "2026-12-14" },
  copies: [{ key: "title", lang: "pl", value: "Nowy tytuł" }],
};

describe("toPulledDraft()", () => {
  describe("given the account's copy read back", () => {
    it("takes its content and keeps the stored draft's id, revision, status, source and note", () => {
      const pulled = toPulledDraft(stored, read);

      expect(pulled).toMatchObject({
        id: stored.id,
        revision: 7,
        status: "draft",
        source: stored.source,
        review: stored.review,
        copies: read.copies,
      });
    });

    it("has no source or note when the stored draft has none", () => {
      const pulled = toPulledDraft(createTestDraft(), read);

      expect(pulled.source).toBeUndefined();
      expect(pulled.review).toBeUndefined();
    });
  });

  describe("given a logo kept only in this browser", () => {
    it("keeps it when the copy has none", () => {
      const logo = image("logo-1", "local:logo-1");
      const pulled = toPulledDraft(
        setQuizImage(stored, "image.logo", logo),
        read,
      );

      expect(pulled.assets).toEqual([logo]);
      expect(pulled.config).toContainEqual({
        key: "image.logo",
        value: "logo-1",
      });
    });

    it("takes the copy's own when it has one", () => {
      const own = image("logo-api", "https://cdn.example/logo.png");
      const pulled = toPulledDraft(
        setQuizImage(stored, "image.logo", image("logo-1", "local:logo-1")),
        setQuizImage(read, "image.logo", own),
      );

      expect(pulled.assets).toEqual([own]);
    });
  });
});
