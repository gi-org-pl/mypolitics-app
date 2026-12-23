import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { exportDraft } from "@/services/draft-store/utils/exportDraft";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { createStartDraft } from "./createStartDraft";

const NEW_ID = "00000000-0000-4000-8000-0000000000aa";
const FIRST_ID = "00000000-0000-4000-8000-000000000001";

describe("createStartDraft()", () => {
  describe("given the blank way", () => {
    it("stores an empty draft with the title under the new id", async () => {
      const store = createMemoryDraftStore();
      const result = await createStartDraft(
        { mode: "blank", title: "Moje miasto" },
        store,
        () => NEW_ID,
      );

      expect(result).toEqual({ ok: true, id: NEW_ID });

      const loaded = await store.load(NEW_ID);

      expect(loaded.ok && loaded.draft.copies).toEqual([
        { key: "title", lang: "pl", value: "Moje miasto" },
      ]);
      expect(loaded.ok && loaded.draft.questions).toEqual([]);
    });

    it("makes a random id when none is given", async () => {
      const store = createMemoryDraftStore();
      const result = await createStartDraft(
        { mode: "blank", title: "" },
        store,
      );

      expect(result.ok).toBe(true);
      expect(await store.list()).toHaveLength(1);
    });
  });

  describe("given the copy way", () => {
    it("stores the chosen parts with their own copy of the images", async () => {
      const store = createMemoryDraftStore();
      const ref = await store.putAsset(DRAFT_ID, new Blob(["png"]));
      const source = {
        ...createTestDraft(),
        assets: [
          { id: ref.id, mime: "image/png", width: 1, height: 1, uri: ref.uri },
        ],
        config: [{ key: "image.banner", value: ref.id }],
        copies: [{ key: "description", lang: "pl", value: "Opis" }],
      };
      let next = 0;
      const createId = () =>
        `00000000-0000-4000-8000-${String((next += 1)).padStart(12, "0")}`;

      const result = await createStartDraft(
        {
          mode: "copy",
          title: "Kopia",
          source,
          choice: {
            parts: new Set(["questions", "description"]),
            questionIds: source.questions.map(({ id }) => id),
          },
        },
        store,
        createId,
      );

      expect(result).toEqual({ ok: true, id: FIRST_ID });

      const loaded = await store.load(FIRST_ID);

      if (!loaded.ok) throw new Error("the draft was not stored");

      const [asset] = loaded.draft.assets;

      expect(loaded.draft.questions).toHaveLength(source.questions.length);
      expect(loaded.draft.orientations).toEqual([]);
      expect(asset.id).not.toBe(ref.id);
      expect(loaded.draft.config).toEqual([
        { key: "image.banner", value: asset.id },
      ]);
      expect(await store.getAsset(asset.id)).toBeDefined();
    });
  });

  describe("given the file way", () => {
    it("stores the draft of a valid file under a new id", async () => {
      const store = createMemoryDraftStore();
      const { content } = await exportDraft(createTestDraft(), store);
      const result = await createStartDraft(
        { mode: "file", text: content, fileName: "szkic.json" },
        store,
        () => NEW_ID,
      );

      expect(result).toEqual({ ok: true, id: NEW_ID });
      expect((await store.load(NEW_ID)).ok).toBe(true);
    });

    it("answers a failure for text that is not a draft", async () => {
      const store = createMemoryDraftStore();

      expect(
        await createStartDraft({ mode: "file", text: "{" }, store),
      ).toEqual({ ok: false });
      expect(await store.list()).toEqual([]);
    });
  });

  describe("given a store that refuses the draft", () => {
    it("answers a failure", async () => {
      const store = createMemoryDraftStore();

      vi.spyOn(store, "create").mockResolvedValue({
        ok: false,
        error: "storage",
      });

      expect(
        await createStartDraft({ mode: "blank", title: "x" }, store),
      ).toEqual({ ok: false });
    });

    it("keeps no copy of the images", async () => {
      const store = createMemoryDraftStore();
      const ref = await store.putAsset(DRAFT_ID, new Blob(["png"]));
      const putAsset = vi.spyOn(store, "putAsset");
      vi.spyOn(store, "create").mockResolvedValue({
        ok: false,
        error: "storage",
      });

      const result = await createStartDraft(
        {
          mode: "copy",
          title: "Kopia",
          source: {
            ...createTestDraft(),
            assets: [
              {
                id: ref.id,
                mime: "image/png",
                width: 1,
                height: 1,
                uri: ref.uri,
              },
            ],
          },
          choice: { parts: new Set(["description"]), questionIds: [] },
        },
        store,
      );
      const { id } = await putAsset.mock.results[0].value;

      expect(result).toEqual({ ok: false });
      expect(await store.getAsset(id)).toBeUndefined();
      expect(await store.getAsset(ref.id)).toBeDefined();
    });
  });
});
