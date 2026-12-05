import { describe, expect, it } from "vitest";

import { createTestDraft } from "@/utils/quiz-draft/quizDraft.fixtures";
import { describeDraftStoreContract } from "@/utils/vitest/draft-store/describeDraftStoreContract";

import { createMemoryDraftStore } from "./createMemoryDraftStore";

describeDraftStoreContract("createMemoryDraftStore()", () =>
  createMemoryDraftStore(),
);

describe("createMemoryDraftStore()", () => {
  describe("given two drafts saved at different times", () => {
    it("lists the newest first", async () => {
      let time = 0;
      const store = createMemoryDraftStore(() => new Date((time += 1000)));
      const older = createTestDraft();
      const newer = {
        ...createTestDraft(),
        id: "00000000-0000-4000-8000-0000000000fe",
      };

      await store.create(older);
      await store.create(newer);

      expect((await store.list()).map(({ id }) => id)).toEqual([
        newer.id,
        older.id,
      ]);
    });
  });

  describe("given an asset of one draft", () => {
    it("keeps it when another draft is removed", async () => {
      const store = createMemoryDraftStore();
      const ref = await store.putAsset(createTestDraft().id, new Blob(["a"]));

      await store.remove("00000000-0000-4000-8000-0000000000fe");

      expect(await store.getAsset(ref.id)).toBeDefined();
    });
  });
});
