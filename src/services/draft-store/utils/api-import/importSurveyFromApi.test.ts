import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { SurveyLoadStatus } from "@/types/survey";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { importSurveyFromApi } from "./importSurveyFromApi";

const ready = (lang: string) => ({
  status: SurveyLoadStatus.Ready,
  survey: {
    ...identityQuiz,
    defaultLanguage: "pl",
    supportedLanguages: ["pl", "en"],
    name: `quiz ${lang}`,
  },
});

describe("importSurveyFromApi()", () => {
  describe("given a quiz in two languages", () => {
    it("reads each language by name and stores one draft", async () => {
      const read = vi.fn(async (_id: string, lang: string) => ready(lang));
      const store = createMemoryDraftStore();
      const result = await importSurveyFromApi(identityQuiz.id, store, read);

      expect(read.mock.calls.map(([, lang]) => lang)).toEqual([
        "pl",
        "pl",
        "en",
      ]);
      expect(
        result.ok &&
          result.draft.copies.map(({ lang, value }) => [lang, value]),
      ).toEqual([
        ["pl", "quiz pl"],
        ["en", "quiz en"],
      ]);
      expect((await store.list()).map(({ id }) => id)).toEqual([
        identityQuiz.id,
      ]);
    });
  });

  describe("given a quiz the API does not have", () => {
    it("answers not-found", async () => {
      const read = async () => ({ status: SurveyLoadStatus.NotFound });

      expect(
        await importSurveyFromApi("x", createMemoryDraftStore(), read),
      ).toEqual({ ok: false, error: "not-found" });
    });
  });

  describe("given a failed reply, first or in another language", () => {
    it("answers failed", async () => {
      const failing = async () => ({ status: SurveyLoadStatus.Failed });
      const failingEnglish = async (_id: string, lang: string) =>
        lang === "en" ? { status: SurveyLoadStatus.Failed } : ready(lang);

      expect(
        await importSurveyFromApi("x", createMemoryDraftStore(), failing),
      ).toEqual({ ok: false, error: "failed" });
      expect(
        await importSurveyFromApi(
          "x",
          createMemoryDraftStore(),
          failingEnglish,
        ),
      ).toEqual({ ok: false, error: "failed" });
    });
  });

  describe("given a store that refuses the draft", () => {
    it("answers storage", async () => {
      const store = {
        create: async () => ({ ok: false as const, error: "storage" as const }),
      };

      expect(
        await importSurveyFromApi(
          "x",
          store,
          async (_id: string, lang: string) => ready(lang),
        ),
      ).toEqual({
        ok: false,
        error: "storage",
      });
    });
  });
  describe("given a quiz that names no default language", () => {
    it("reads it in Polish", async () => {
      const read = vi.fn(async () => ({
        status: SurveyLoadStatus.Ready,
        survey: {
          ...identityQuiz,
          defaultLanguage: undefined,
          supportedLanguages: [],
        },
      }));
      const result = await importSurveyFromApi(
        "x",
        createMemoryDraftStore(),
        read,
      );

      expect(result.ok && result.draft.languages).toEqual({
        default: "pl",
        supported: ["pl"],
      });
    });
  });

  describe("given a store that already changed the draft", () => {
    it("answers conflict", async () => {
      const store = {
        create: async () => ({
          ok: false as const,
          error: "conflict" as const,
        }),
      };

      expect(
        await importSurveyFromApi(
          "x",
          store,
          async (_id: string, lang: string) => ready(lang),
        ),
      ).toEqual({
        ok: false,
        error: "conflict",
      });
    });
  });
});
