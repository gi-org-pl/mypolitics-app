import type { AxiosInstance } from "axios";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { startNewVersion } from "@/services/owner-quizzes/client/startNewVersion";
import { SurveyLoadStatus } from "@/types/survey";
import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { identityQuiz } from "@/utils/running-state/identityQuiz.fixtures";

import { importNewVersion } from "./importNewVersion";

vi.mock("@/services/owner-quizzes/client/startNewVersion", () => ({
  startNewVersion: vi.fn(),
}));

const http = {} as AxiosInstance;
const VERSION_ID = identityQuiz.id;

const read = vi.fn(async () => ({
  status: SurveyLoadStatus.Ready,
  survey: {
    ...identityQuiz,
    defaultLanguage: "pl",
    supportedLanguages: ["pl"],
  },
}));

describe("importNewVersion()", () => {
  beforeEach(() => {
    read.mockClear();
    vi.mocked(startNewVersion).mockResolvedValue({
      ok: true,
      surveyId: VERSION_ID,
    });
  });

  describe("given a published quiz of the owner", () => {
    it("starts its new version and keeps it as a draft linked to it", async () => {
      const store = createMemoryDraftStore();
      const createLinked = vi.fn(store.create);

      await expect(
        importNewVersion("published", { ...store, createLinked }, http, read),
      ).resolves.toBe(VERSION_ID);
      expect(startNewVersion).toHaveBeenCalledWith(http, "published");
      expect(createLinked).toHaveBeenCalledWith(
        expect.objectContaining({ id: VERSION_ID }),
        VERSION_ID,
      );
    });

    it("leaves the draft the published quiz was made from as it is", async () => {
      const store = createMemoryDraftStore();
      const original = createTestDraft();
      await store.create(original);
      const before = await store.load(original.id);

      await importNewVersion(
        "published",
        { ...store, createLinked: store.create },
        http,
        read,
      );

      expect(await store.load(original.id)).toEqual(before);
      expect((await store.list()).map(({ id }) => id).sort()).toEqual(
        [original.id, VERSION_ID].sort(),
      );
    });

    it("makes no draft with a store that cannot link it to its survey", async () => {
      const store = createMemoryDraftStore();

      await expect(
        importNewVersion("published", store, http, read),
      ).resolves.toBeUndefined();
      expect(await store.load(VERSION_ID)).toMatchObject({ ok: false });
    });
  });

  describe("given a version this browser has already", () => {
    it("opens it as it is", async () => {
      const memory = createMemoryDraftStore();
      const store = { ...memory, createLinked: memory.create };

      await importNewVersion("published", store, http, read);
      read.mockClear();

      await expect(
        importNewVersion("published", store, http, read),
      ).resolves.toBe(VERSION_ID);
      expect(read).not.toHaveBeenCalled();
    });
  });

  describe("given a step that does not work", () => {
    it("gives nothing when the API refuses the new version", async () => {
      vi.mocked(startNewVersion).mockResolvedValue({
        ok: false,
        error: "forbidden",
      });

      await expect(
        importNewVersion("published", createMemoryDraftStore(), http, read),
      ).resolves.toBeUndefined();
    });

    it("gives nothing when the version cannot be read", async () => {
      read.mockResolvedValueOnce({
        status: SurveyLoadStatus.NotFound,
      } as never);

      await expect(
        importNewVersion("published", createMemoryDraftStore(), http, read),
      ).resolves.toBeUndefined();
    });

    it("gives nothing when the draft cannot be stored", async () => {
      const store = createMemoryDraftStore();

      await expect(
        importNewVersion(
          "published",
          {
            ...store,
            createLinked: async () => ({ ok: false, error: "storage" }),
          },
          http,
          read,
        ),
      ).resolves.toBeUndefined();
    });
  });
});
