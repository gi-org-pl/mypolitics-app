import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { ResultModuleDraft } from "@/types/quiz-draft";
import { findModuleValue } from "@/utils/quiz-draft/keys/findModuleValue";
import { setModuleValue } from "@/utils/quiz-draft/operations/setModuleValue";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { exportDraft } from "./exportDraft";
import { importDraftFile } from "./importDraftFile";

const NEW_ID = "00000000-0000-4000-8000-0000000000aa";
const ASSET_ID = "00000000-0000-4000-8000-0000000000ab";
const NOW = () => new Date("2026-12-05T12:00:00.000Z");

const createDraftWithBanner = async (
  store: ReturnType<typeof createMemoryDraftStore>,
) => {
  const ref = await store.putAsset(
    DRAFT_ID,
    new Blob(["png"], { type: "image/png" }),
  );
  const draft = createTestDraft();

  draft.assets = [
    { id: ASSET_ID, mime: "image/png", width: 1200, height: 630, uri: ref.uri },
  ];
  draft.config = [{ key: "image.banner", value: ASSET_ID }];
  await store.create(draft);

  return draft;
};

describe("importDraftFile()", () => {
  describe("given text that is not JSON", () => {
    it("refuses it as not-json", async () => {
      expect(await importDraftFile("{", createMemoryDraftStore())).toEqual({
        ok: false,
        error: "not-json",
      });
    });
  });

  describe("given JSON that is not a draft", () => {
    it("refuses it as not-a-draft and stores nothing", async () => {
      const store = createMemoryDraftStore();

      expect(await importDraftFile('{"a":1}', store)).toEqual({
        ok: false,
        error: "not-a-draft",
      });
      expect(await store.list()).toEqual([]);
    });
  });

  describe("given a file saved by a newer app", () => {
    it("refuses it with its version", async () => {
      const text = JSON.stringify({ ...createTestDraft(), schemaVersion: 9 });

      expect(await importDraftFile(text, createMemoryDraftStore())).toEqual({
        ok: false,
        error: "newer-version",
        version: 9,
      });
    });
  });

  describe("given a valid file and no options", () => {
    it("stores it as a new draft with a new id and its source", async () => {
      const store = createMemoryDraftStore();
      const result = await importDraftFile(
        JSON.stringify({
          ...createTestDraft(),
          revision: 7,
          status: "in_review",
        }),
        store,
        { fileName: "quiz.json", now: NOW },
        () => NEW_ID,
      );

      expect(
        result.ok && [
          result.draft.id,
          result.draft.revision,
          result.draft.status,
          result.draft.source,
        ],
      ).toEqual([
        NEW_ID,
        0,
        "draft",
        {
          kind: "file",
          ref: "quiz.json",
          importedAt: "2026-12-05T12:00:00.000Z",
        },
      ]);
      expect((await store.list()).map(({ id }) => id)).toEqual([NEW_ID]);
    });
  });

  describe("given a file of a quiz returned from a review", () => {
    it("leaves the review out of the new draft", async () => {
      const store = createMemoryDraftStore();
      const result = await importDraftFile(
        JSON.stringify({
          ...createTestDraft(),
          review: {
            note: "Pytanie 4.",
            submittedAt: "2026-12-05T09:00:00.000Z",
          },
        }),
        store,
        {},
        () => NEW_ID,
      );
      const stored = await store.load(NEW_ID);

      expect(result.ok && result.draft).not.toHaveProperty("review");
      expect(stored.ok && stored.draft).not.toHaveProperty("review");
    });
  });

  describe("given a file of a draft read from a quiz of the API", () => {
    it("keeps the quiz as its source, for a new version of it", async () => {
      const source = {
        kind: "api" as const,
        ref: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
        importedAt: "2026-12-01T12:00:00.000Z",
      };
      const store = createMemoryDraftStore();
      const result = await importDraftFile(
        JSON.stringify({ ...createTestDraft(), source }),
        store,
        { fileName: "quiz.json", now: NOW },
        () => NEW_ID,
      );
      const stored = await store.load(NEW_ID);

      expect(result.ok && result.draft.source).toEqual(source);
      expect(stored.ok && stored.draft.source).toEqual(source);
    });
  });

  describe("given a file and a draft to replace", () => {
    it("keeps that draft's id and continues its revision", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());

      const text = JSON.stringify({
        ...createTestDraft(),
        id: NEW_ID,
        copies: [],
      });
      const result = await importDraftFile(text, store, {
        replace: { id: DRAFT_ID, expectedRevision: 0 },
      });

      expect(
        result.ok && [
          result.draft.id,
          result.draft.revision,
          result.draft.copies,
        ],
      ).toEqual([DRAFT_ID, 1, []]);
    });

    it("keeps the replaced draft's status and returns the draft as stored", async () => {
      const store = createMemoryDraftStore();

      await store.create({ ...createTestDraft(), status: "approved" });

      const result = await importDraftFile(
        JSON.stringify(createTestDraft()),
        store,
        {
          replace: { id: DRAFT_ID, expectedRevision: 0 },
        },
      );
      const loaded = await store.load(DRAFT_ID);

      expect(result.ok && result.draft.status).toBe("approved");
      expect(result.ok && loaded.ok && result.draft).toEqual(
        loaded.ok && loaded.draft,
      );
    });

    it("returns the draft it sent when the store cannot read it back", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());

      const result = await importDraftFile(
        JSON.stringify(createTestDraft()),
        { ...store, load: async () => ({ ok: false, error: "not-found" }) },
        { replace: { id: DRAFT_ID, expectedRevision: 0 } },
      );

      expect(result.ok && result.draft.revision).toBe(1);
    });

    it("answers a conflict when the draft was saved in the meantime", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());
      await store.save(createTestDraft(), 0);

      expect(
        await importDraftFile(JSON.stringify(createTestDraft()), store, {
          replace: { id: DRAFT_ID, expectedRevision: 0 },
        }),
      ).toEqual({ ok: false, error: "conflict" });
    });
  });

  describe("given the same file in both modes", () => {
    it("adds a new draft once, and replaces the target once", async () => {
      const store = createMemoryDraftStore();

      await store.create(createTestDraft());

      const text = JSON.stringify(createTestDraft());

      await importDraftFile(text, store, {}, () => NEW_ID);
      await importDraftFile(text, store, {
        replace: { id: DRAFT_ID, expectedRevision: 0 },
      });

      expect((await store.list()).map(({ id }) => id).sort()).toEqual(
        [DRAFT_ID, NEW_ID].sort(),
      );
    });
  });

  describe("given an exported draft with an image", () => {
    it("round-trips in a clean store, apart from id, source and asset ids", async () => {
      const source = createMemoryDraftStore();
      const draft = await createDraftWithBanner(source);
      const { content } = await exportDraft(draft, source);
      const target = createMemoryDraftStore();
      const result = await importDraftFile(
        content,
        target,
        { now: NOW },
        () => NEW_ID,
      );

      if (!result.ok) throw new Error(result.error);

      const [asset] = result.draft.assets;

      expect(asset.id).not.toBe(ASSET_ID);
      expect(result.draft.config).toEqual([
        { key: "image.banner", value: asset.id },
      ]);
      expect(
        (await target.getAsset(asset.uri.slice("local:".length)))?.size,
      ).toBe(3);

      expect({
        ...result.draft,
        id: draft.id,
        source: undefined,
        assets: draft.assets,
        config: draft.config,
      }).toEqual({ ...draft, source: undefined });
      expect([result.draft.id, result.draft.source?.kind]).toEqual([
        NEW_ID,
        "file",
      ]);
    });
  });

  describe("given an exported draft whose module gives each side of its axis its own percent", () => {
    it("keeps the setting, and adds none to the other modules", async () => {
      const sample = createReadySampleQuiz();
      const pair = sample.resultModules.find(
        ({ type }) => type === "double_axis",
      ) as ResultModuleDraft;
      const draft = setModuleValue(sample, pair.id, "axisScale", "separate");
      const { content } = await exportDraft(draft, createMemoryDraftStore());
      const result = await importDraftFile(
        content,
        createMemoryDraftStore(),
        { now: NOW },
        () => NEW_ID,
      );

      if (!result.ok) throw new Error(result.error);

      expect(
        result.draft.resultModules.flatMap((module) => {
          const scale = findModuleValue(module, "axisScale");

          return scale === undefined ? [] : [[module.id, scale]];
        }),
      ).toEqual([[pair.id, "separate"]]);
    });
  });

  describe("given the same file imported twice, then one copy deleted", () => {
    it("leaves the other copy its image", async () => {
      const source = createMemoryDraftStore();
      const { content } = await exportDraft(
        await createDraftWithBanner(source),
        source,
      );
      const store = createMemoryDraftStore();
      const ids = [NEW_ID, `${NEW_ID.slice(0, -1)}c`];
      const first = await importDraftFile(content, store, {}, () => ids[0]);
      const second = await importDraftFile(content, store, {}, () => ids[1]);

      if (!(first.ok && second.ok)) throw new Error("import failed");

      await store.remove(first.draft.id);

      const [asset] = second.draft.assets;

      expect(
        (await store.getAsset(asset.uri.slice("local:".length)))?.size,
      ).toBe(3);
    });
  });
  describe("given embedded images that are not data URIs", () => {
    it("imports the draft without them", async () => {
      const text = JSON.stringify({
        ...createTestDraft(),
        assets: [
          {
            id: ASSET_ID,
            mime: "image/png",
            width: 1,
            height: 1,
            uri: "local:a",
          },
        ],
        embeddedAssets: { [ASSET_ID]: 42, other: "not a data uri" },
      });
      const result = await importDraftFile(text, createMemoryDraftStore());

      expect(result.ok && result.draft.assets).toEqual([]);
    });
  });

  describe("when the store refuses the new draft", () => {
    it("answers the store's error", async () => {
      const store = createMemoryDraftStore();

      expect(
        await importDraftFile(JSON.stringify(createTestDraft()), {
          ...store,
          create: async () => ({ ok: false, error: "storage" }),
        }),
      ).toEqual({ ok: false, error: "storage" });
    });

    it("keeps no image of the file", async () => {
      const source = createMemoryDraftStore();
      const { content } = await exportDraft(
        await createDraftWithBanner(source),
        source,
      );
      const store = createMemoryDraftStore();
      const putAsset = vi.spyOn(store, "putAsset");
      vi.spyOn(store, "create").mockResolvedValue({
        ok: false,
        error: "storage",
      });

      await importDraftFile(content, store);

      const { id } = await putAsset.mock.results[0].value;

      expect(await store.getAsset(id)).toBeUndefined();
    });
  });
});
