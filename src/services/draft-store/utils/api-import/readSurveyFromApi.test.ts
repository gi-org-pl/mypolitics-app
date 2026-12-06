import { describe, expect, it, vi } from "vitest";

import { SurveyLoadStatus } from "@/types/survey";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { readSurveyFromApi } from "./readSurveyFromApi";

const ready = (lang: string) => ({
  status: SurveyLoadStatus.Ready,
  survey: {
    ...identityQuiz,
    defaultLanguage: "pl",
    supportedLanguages: ["pl", "en"],
    name: `quiz ${lang}`,
  },
});

describe("readSurveyFromApi()", () => {
  describe("given a quiz in two languages", () => {
    it("reads each language by name and answers one draft, storing nothing", async () => {
      const read = vi.fn(async (_id: string, lang: string) => ready(lang));
      const result = await readSurveyFromApi(
        identityQuiz.id,
        read,
        () => new Date("2026-12-06T00:00:00Z"),
      );

      expect(read.mock.calls.map(([, lang]) => lang)).toEqual([
        "pl",
        "pl",
        "en",
      ]);
      expect(result.ok && result.draft.id).toBe(identityQuiz.id);
      expect(result.ok && result.draft.source).toEqual({
        kind: "api",
        ref: identityQuiz.id,
        importedAt: "2026-12-06T00:00:00.000Z",
      });
      expect(
        result.ok &&
          result.draft.copies.map(({ lang, value }) => [lang, value]),
      ).toEqual([
        ["pl", "quiz pl"],
        ["en", "quiz en"],
      ]);
    });
  });

  describe("given a quiz the API does not have", () => {
    it("answers not-found", async () => {
      const read = async () => ({ status: SurveyLoadStatus.NotFound });

      expect(await readSurveyFromApi("x", read)).toEqual({
        ok: false,
        error: "not-found",
      });
    });
  });

  describe("given a failed reply, first or in another language", () => {
    it("answers failed", async () => {
      const failing = async () => ({ status: SurveyLoadStatus.Failed });
      const failingEnglish = async (_id: string, lang: string) =>
        lang === "en" ? { status: SurveyLoadStatus.Failed } : ready(lang);

      expect(await readSurveyFromApi("x", failing)).toEqual({
        ok: false,
        error: "failed",
      });
      expect(await readSurveyFromApi("x", failingEnglish)).toEqual({
        ok: false,
        error: "failed",
      });
    });
  });

  describe("given a quiz that names no default language", () => {
    it("reads it in Polish", async () => {
      const read = async () => ({
        status: SurveyLoadStatus.Ready,
        survey: {
          ...identityQuiz,
          defaultLanguage: undefined,
          supportedLanguages: [],
        },
      });
      const result = await readSurveyFromApi("x", read);

      expect(result.ok && result.draft.languages).toEqual({
        default: "pl",
        supported: ["pl"],
      });
    });
  });
});
