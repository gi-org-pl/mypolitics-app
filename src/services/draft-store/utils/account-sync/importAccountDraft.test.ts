import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { SurveyLoadStatus } from "@/types/survey";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { importAccountDraft } from "./importAccountDraft";

const SURVEY_ID = identityQuiz.id;

const read = vi.fn(async () => ({
  status: SurveyLoadStatus.Ready,
  survey: {
    ...identityQuiz,
    defaultLanguage: "pl",
    supportedLanguages: ["pl"],
  },
}));

const linkingStore = () => {
  const store = createMemoryDraftStore();
  const createLinked = vi.fn(store.create);

  return { store, createLinked, linking: { ...store, createLinked } };
};

describe("importAccountDraft()", () => {
  describe("given a draft of the account this browser does not have", () => {
    it("reads it and keeps it as a draft linked to its survey", async () => {
      const { createLinked, linking } = linkingStore();

      await expect(
        importAccountDraft({ id: SURVEY_ID }, linking, read),
      ).resolves.toBe(SURVEY_ID);
      expect(read).toHaveBeenCalledWith(SURVEY_ID, "pl");
      expect(createLinked).toHaveBeenCalledWith(
        expect.objectContaining({ id: SURVEY_ID }),
        SURVEY_ID,
      );
    });

    it("keeps the reviewer's note of a survey sent back", async () => {
      const { createLinked, linking } = linkingStore();

      await importAccountDraft(
        { id: SURVEY_ID, reviewNote: "Popraw pytania" },
        linking,
        read,
      );

      expect(createLinked.mock.calls[0][0].review).toEqual({
        note: "Popraw pytania",
      });
    });

    it("gives nothing when it cannot be read", async () => {
      const { linking } = linkingStore();

      await expect(
        importAccountDraft({ id: SURVEY_ID }, linking, async () => ({
          status: SurveyLoadStatus.Failed,
        })),
      ).resolves.toBeUndefined();
    });

    it("gives nothing when it cannot be linked", async () => {
      const { linking } = linkingStore();

      await expect(
        importAccountDraft(
          { id: SURVEY_ID },
          {
            ...linking,
            createLinked: async () => ({ ok: false, error: "storage" }),
          },
          read,
        ),
      ).resolves.toBeUndefined();
    });

    it("makes no draft with a store that cannot link it", async () => {
      const store = createMemoryDraftStore();

      await expect(
        importAccountDraft({ id: SURVEY_ID }, store, read),
      ).resolves.toBeUndefined();
    });
  });

  describe("given a draft this browser has already", () => {
    it("opens it as it is", async () => {
      const { store, createLinked, linking } = linkingStore();
      await store.create({ ...createTestDraft(), id: SURVEY_ID });

      await expect(
        importAccountDraft({ id: SURVEY_ID }, linking, read),
      ).resolves.toBe(SURVEY_ID);
      expect(createLinked).not.toHaveBeenCalled();
    });
  });
});
