import { describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type {
  PublicationLink,
  PublicationLinks,
  RemoteStatus,
} from "@/types/survey-publish";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { applyRemoteStatus } from "./applyRemoteStatus";

const createLinks = (): PublicationLinks & {
  put: ReturnType<typeof vi.fn>;
} => {
  const map = new Map<string, PublicationLink>();

  return {
    get: async (id) => map.get(id),
    put: vi.fn(async (link: PublicationLink) => {
      map.set(link.draftId, link);
    }),
    remove: async (id) => {
      map.delete(id);
    },
    list: async () => [...map.values()],
  };
};

const link = (overrides: Partial<PublicationLink> = {}): PublicationLink => ({
  draftId: DRAFT_ID,
  surveyId: "s1",
  status: "in_review",
  isPublic: false,
  sent: null,
  ids: {},
  questionIds: {},
  sectionIds: {},
  orphanedSurveyIds: [],
  ...overrides,
});

const status = (overrides: Partial<RemoteStatus> = {}): RemoteStatus => ({
  surveyId: "s1",
  status: "in_review",
  isPublic: false,
  ...overrides,
});

// A store holding the test draft, already sent for review.
const createSentStore = async () => {
  const local = createMemoryDraftStore();

  await local.create(createTestDraft());
  await local.requestReview(DRAFT_ID, 0);

  return local;
};

describe("applyRemoteStatus()", () => {
  describe("given a copy missing from the account", () => {
    it("changes nothing", async () => {
      const links = createLinks();
      const current = link();

      await expect(
        applyRemoteStatus(await createSentStore(), links, current, undefined),
      ).resolves.toBe(current);
      expect(links.put).not.toHaveBeenCalled();
    });
  });

  describe("given a status that is what the link already says", () => {
    it("changes nothing", async () => {
      const links = createLinks();
      const current = link({ reviewNote: "Note" });

      await expect(
        applyRemoteStatus(
          await createSentStore(),
          links,
          current,
          status({ reviewNote: "Note" }),
        ),
      ).resolves.toBe(current);
      expect(links.put).not.toHaveBeenCalled();
    });
  });

  describe.each([
    ["status", { status: "approved" as const }],
    ["visibility", { isPublic: true }],
    ["note", { reviewNote: "New note" }],
  ])("given a copy whose %s changed", (_, change) => {
    it("remembers it in the link", async () => {
      const links = createLinks();

      const next = await applyRemoteStatus(
        await createSentStore(),
        links,
        link(),
        status(change),
      );

      expect(next).toMatchObject(change);
      expect(links.put).toHaveBeenCalledWith(next);
    });
  });

  describe("given an approved copy", () => {
    it("leaves the draft waiting", async () => {
      const local = await createSentStore();

      await applyRemoteStatus(
        local,
        createLinks(),
        link(),
        status({ status: "approved", isPublic: true }),
      );

      expect(await local.load(DRAFT_ID)).toMatchObject({
        ok: true,
        draft: { status: "in_review" },
      });
    });
  });

  describe("given a copy a reviewer returned with a note", () => {
    it("makes the draft editable again with the note", async () => {
      const local = await createSentStore();

      const next = await applyRemoteStatus(
        local,
        createLinks(),
        link(),
        status({ status: "draft", reviewNote: "Fix the questions" }),
      );
      const loaded = await local.load(DRAFT_ID);

      expect(next).toMatchObject({
        status: "draft",
        reviewNote: "Fix the questions",
      });
      expect(loaded).toMatchObject({
        ok: true,
        draft: { status: "draft", review: { note: "Fix the questions" } },
      });
    });
  });

  describe.each([
    ["sent back for fixes", "back_for_fixes", link()],
    ["rejected", "rejected", link()],
    ["removed after publication", "removed", link({ status: "approved" })],
  ] as const)(
    "given a copy %s, with the reviewer's words",
    (_, next, current) => {
      it("makes the draft editable again with them", async () => {
        const local = await createSentStore();

        await applyRemoteStatus(
          local,
          createLinks(),
          current,
          status({ status: next, reviewNote: "Pytanie 4 podpowiada." }),
        );

        expect(await local.load(DRAFT_ID)).toMatchObject({
          ok: true,
          draft: { status: "draft", review: { note: "Pytanie 4 podpowiada." } },
        });
      });
    },
  );

  describe("given a copy its newer version replaced", () => {
    it("leaves the draft waiting", async () => {
      const local = await createSentStore();

      await applyRemoteStatus(
        local,
        createLinks(),
        link({ status: "approved" }),
        status({ status: "replaced" }),
      );

      expect(await local.load(DRAFT_ID)).toMatchObject({
        ok: true,
        draft: { status: "in_review" },
      });
    });
  });

  describe("given a copy that was already back with its author", () => {
    it("leaves a draft waiting here alone when only the note changes", async () => {
      const local = await createSentStore();
      const withdraw = vi.spyOn(local, "withdraw");

      await applyRemoteStatus(
        local,
        createLinks(),
        link({ status: "draft" }),
        status({ status: "draft", reviewNote: "Kept note" }),
      );

      expect(withdraw).not.toHaveBeenCalled();
    });
  });

  describe("given a copy that was withdrawn elsewhere, with no note", () => {
    it("makes the draft editable again and writes no note", async () => {
      const local = await createSentStore();
      const save = vi.spyOn(local, "save");

      await applyRemoteStatus(
        local,
        createLinks(),
        link(),
        status({ status: "draft" }),
      );

      expect(save).not.toHaveBeenCalled();
      expect(await local.load(DRAFT_ID)).toMatchObject({
        ok: true,
        draft: { status: "draft" },
      });
    });
  });

  describe("given a returned copy whose draft is no longer waiting here", () => {
    it("leaves the draft as it is", async () => {
      const local = createMemoryDraftStore();

      await local.create(createTestDraft());
      const withdraw = vi.spyOn(local, "withdraw");

      const next = await applyRemoteStatus(
        local,
        createLinks(),
        link(),
        status({ status: "draft", reviewNote: "Note" }),
      );

      expect(withdraw).not.toHaveBeenCalled();
      expect(next.status).toBe("draft");
    });
  });

  describe("given a returned copy whose draft is gone", () => {
    it("still remembers the status in the link", async () => {
      const links = createLinks();

      const next = await applyRemoteStatus(
        createMemoryDraftStore(),
        links,
        link(),
        status({ status: "draft" }),
      );

      expect(next.status).toBe("draft");
      expect(links.put).toHaveBeenCalledWith(next);
    });
  });

  describe("given a draft that cannot be taken back here", () => {
    it("writes no note", async () => {
      const local = await createSentStore();
      vi.spyOn(local, "withdraw").mockResolvedValue({
        ok: false,
        error: "conflict",
      });
      const save = vi.spyOn(local, "save");

      await applyRemoteStatus(
        local,
        createLinks(),
        link(),
        status({ status: "draft", reviewNote: "Note" }),
      );

      expect(save).not.toHaveBeenCalled();
    });
  });

  describe("given a link that cannot be stored", () => {
    it("still returns the new link", async () => {
      const links = createLinks();
      links.put.mockRejectedValue(new Error("storage"));

      await expect(
        applyRemoteStatus(
          await createSentStore(),
          links,
          link(),
          status({ status: "approved" }),
        ),
      ).resolves.toMatchObject({ status: "approved" });
    });
  });
});
