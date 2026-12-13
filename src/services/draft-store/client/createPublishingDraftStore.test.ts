import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { PUBLICATION_STATUS_TIMEOUT_MS } from "@/constants/draft-store";
import type {
  DraftRemote,
  PublicationLink,
  PublicationLinks,
  RemoteError,
  RemoteResult,
  RemoteStatus,
} from "@/types/survey-publish";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";

import { createMemoryDraftStore } from "./createMemoryDraftStore";
import { createPublishingDraftStore } from "./createPublishingDraftStore";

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

const createLinks = () => {
  const map = new Map<string, PublicationLink>();
  const links = {
    get: vi.fn(async (id: string) => map.get(id)),
    put: vi.fn(async (value: PublicationLink) => {
      map.set(value.draftId, value);
    }),
    remove: vi.fn(async (id: string) => {
      map.delete(id);
    }),
    list: vi.fn(async () => [...map.values()]),
  } satisfies PublicationLinks;

  return { links, map };
};

const createRemote = () => ({
  publish: vi.fn<DraftRemote["publish"]>(),
  withdraw: vi.fn<DraftRemote["withdraw"]>(),
  statuses: vi.fn<DraftRemote["statuses"]>(),
  remove: vi
    .fn<DraftRemote["remove"]>()
    .mockResolvedValue({ ok: true, value: undefined }),
  versionTarget: vi.fn<DraftRemote["versionTarget"]>(),
  publishVersion: vi.fn<DraftRemote["publishVersion"]>(),
});

const failure = (
  error: RemoteError,
  failedLink?: PublicationLink,
): RemoteResult<never> => ({ ok: false, error, link: failedLink });

const statusOf = (overrides: Partial<RemoteStatus> = {}): RemoteStatus => ({
  surveyId: "s1",
  status: "in_review",
  isPublic: false,
  ...overrides,
});

const createLinksAndLocal = () => ({
  local: createMemoryDraftStore(),
  ...createLinks(),
});

const setup = async ({ isSent = false }: { isSent?: boolean } = {}) => {
  const local = createMemoryDraftStore();
  const remote = createRemote();
  const { links, map } = createLinks();

  await local.create(createTestDraft());
  if (isSent) await local.requestReview(DRAFT_ID, 0);

  remote.statuses.mockResolvedValue({ ok: true, value: [] });

  return {
    local,
    remote,
    links,
    map,
    store: createPublishingDraftStore(local, remote, links),
  };
};

const loadStatus = async (local: ReturnType<typeof createMemoryDraftStore>) => {
  const loaded = await local.load(DRAFT_ID);

  return loaded.ok ? loaded.draft.status : loaded.error;
};

describe("createPublishingDraftStore()", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  describe("requestReview() given a draft that goes through", () => {
    it("sends the draft, remembers the link and waits for review", async () => {
      const { store, local, remote, map } = await setup();
      const copy = link({ sent: null });
      remote.publish.mockResolvedValue({ ok: true, value: copy });

      const result = await store.requestReview(DRAFT_ID, 0);

      expect(result).toEqual({ ok: true, revision: 1 });
      expect(remote.publish).toHaveBeenCalledWith(
        expect.objectContaining({ id: DRAFT_ID }),
        undefined,
      );
      expect(map.get(DRAFT_ID)).toBe(copy);
      expect(await loadStatus(local)).toBe("in_review");
    });

    it("sends the link it knows, read up to date", async () => {
      const { store, remote, map } = await setup();
      const known = link({ status: "draft", surveyId: "s1" });
      map.set(DRAFT_ID, known);
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "draft", reviewNote: "Note" })],
      });
      remote.publish.mockResolvedValue({ ok: true, value: link() });

      await store.requestReview(DRAFT_ID, 0);

      expect(remote.publish).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ surveyId: "s1", reviewNote: "Note" }),
      );
    });

    it("still sends when the link cannot be read", async () => {
      const { store, remote, links } = await setup();
      links.get.mockRejectedValue(new Error("storage"));
      remote.publish.mockResolvedValue({ ok: true, value: link() });

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: true,
        revision: 1,
      });
      expect(remote.publish).toHaveBeenCalledWith(expect.anything(), undefined);
    });
  });

  describe("requestReview() given a send the API did not take", () => {
    it.each([
      ["unreachable", "remote"],
      ["refused", "remote"],
      ["not-draft", "remote"],
      ["forbidden", "remote"],
      ["language", "unsupported-language"],
      ["signed-out", "signed-out"],
      ["in-use", "in-use"],
    ] as const)(
      "answers %s as %s and leaves the draft a draft",
      async (error, expected) => {
        const { store, local, remote } = await setup();
        remote.publish.mockResolvedValue(failure(error));

        await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
          ok: false,
          error: expected,
        });
        expect(await loadStatus(local)).toBe("draft");
      },
    );

    it("keeps the link of a send that broke off, even when it cannot be stored", async () => {
      const { store, remote, links, map } = await setup();
      const left = link({ status: "draft" });
      remote.publish.mockResolvedValue(failure("unreachable", left));

      await store.requestReview(DRAFT_ID, 0);
      expect(map.get(DRAFT_ID)).toBe(left);

      links.put.mockRejectedValue(new Error("storage"));

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "remote",
      });
    });
  });

  describe("requestReview() given a draft that changed while the copy was sent", () => {
    const changeDuringSend = (
      local: ReturnType<typeof createMemoryDraftStore>,
      remote: ReturnType<typeof createRemote>,
      copy: PublicationLink,
    ) =>
      remote.publish.mockImplementation(async (draft) => {
        await local.save(draft, 0);

        return { ok: true, value: copy };
      });

    it("takes the copy back to a draft", async () => {
      const { store, local, remote, map } = await setup();
      const copy = link();
      const back = link({ status: "draft" });
      changeDuringSend(local, remote, copy);
      remote.withdraw.mockResolvedValue({ ok: true, value: back });

      const result = await store.requestReview(DRAFT_ID, 0);

      expect(result).toEqual({ ok: false, error: "conflict", revision: 1 });
      expect(remote.withdraw).toHaveBeenCalledWith(copy);
      expect(map.get(DRAFT_ID)).toBe(back);
      expect(await loadStatus(local)).toBe("draft");
    });

    it("keeps the link of the sent copy when it cannot be taken back", async () => {
      const { store, local, remote, map } = await setup();
      const copy = link();
      changeDuringSend(local, remote, copy);
      remote.withdraw.mockResolvedValue(failure("unreachable"));

      const result = await store.requestReview(DRAFT_ID, 0);

      expect(result).toMatchObject({ ok: false, error: "conflict" });
      expect(map.get(DRAFT_ID)).toBe(copy);
    });
  });

  describe("requestReview() given a copy an earlier send could not take back", () => {
    it("takes it back first, then sends the draft as an update of it", async () => {
      const { store, local, remote, map } = await setup();
      const back = link({ status: "draft" });
      const sent = link({ sent: null });
      map.set(DRAFT_ID, link());
      remote.withdraw.mockResolvedValue({ ok: true, value: back });
      remote.publish.mockResolvedValue({ ok: true, value: sent });

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: true,
        revision: 1,
      });
      expect(remote.publish).toHaveBeenCalledWith(
        expect.objectContaining({ id: DRAFT_ID }),
        back,
      );
      expect(map.get(DRAFT_ID)).toBe(sent);
      expect(await loadStatus(local)).toBe("in_review");
    });

    it("sends nothing while the API still refuses to take it back", async () => {
      const { store, local, remote, map } = await setup();
      const copy = link();
      map.set(DRAFT_ID, copy);
      remote.withdraw.mockResolvedValue(failure("unreachable"));

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "remote",
      });
      expect(remote.publish).not.toHaveBeenCalled();
      expect(map.get(DRAFT_ID)).toBe(copy);
      expect(await loadStatus(local)).toBe("draft");
    });
  });

  describe("requestReview() given a draft the API has no say over", () => {
    it.each([["a revision that is not the stored one", 5]])(
      "goes straight to the browser's store for %s",
      async (_, revision) => {
        const { store, remote } = await setup();

        await expect(store.requestReview(DRAFT_ID, revision)).resolves.toEqual({
          ok: false,
          error: "conflict",
          revision: 0,
        });
        expect(remote.publish).not.toHaveBeenCalled();
      },
    );

    it("goes straight to the browser's store for a draft already waiting", async () => {
      const { store, remote } = await setup({ isSent: true });

      await expect(store.requestReview(DRAFT_ID, 1)).resolves.toEqual({
        ok: false,
        error: "in-review",
      });
      expect(remote.publish).not.toHaveBeenCalled();
    });

    it("goes straight to the browser's store for a draft that is not there", async () => {
      const { store, remote } = await setup();

      await expect(store.requestReview("missing", 0)).resolves.toEqual({
        ok: false,
        error: "not-found",
      });
      expect(remote.publish).not.toHaveBeenCalled();
    });
  });

  describe("withdraw()", () => {
    it("takes back the copy that waits for review, then the draft", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      const back = link({ status: "draft" });
      map.set(DRAFT_ID, link());
      remote.withdraw.mockResolvedValue({ ok: true, value: back });

      await expect(store.withdraw(DRAFT_ID, 1)).resolves.toEqual({
        ok: true,
        revision: 2,
      });
      expect(map.get(DRAFT_ID)).toBe(back);
      expect(await loadStatus(local)).toBe("draft");
    });

    it("keeps the draft waiting when the copy cannot be taken back", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.withdraw.mockResolvedValue(failure("not-draft"));

      await expect(store.withdraw(DRAFT_ID, 1)).resolves.toEqual({
        ok: false,
        error: "remote",
      });
      expect(await loadStatus(local)).toBe("in_review");
    });

    it("goes to the browser's store when the copy is not waiting", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link({ status: "draft" }));
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "draft" })],
      });

      await expect(store.withdraw(DRAFT_ID, 1)).resolves.toEqual({
        ok: true,
        revision: 2,
      });
      expect(remote.withdraw).not.toHaveBeenCalled();
      expect(await loadStatus(local)).toBe("draft");
    });

    it("is done when a reviewer returned the copy before it was taken back", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "draft", reviewNote: "Fix the axes" })],
      });

      const result = await store.withdraw(DRAFT_ID, 1);
      const loaded = await local.load(DRAFT_ID);

      expect(remote.withdraw).not.toHaveBeenCalled();
      expect(loaded.ok && loaded.draft.status).toBe("draft");
      expect(result).toEqual({
        ok: true,
        revision: loaded.ok ? loaded.draft.revision : -1,
      });
      expect(loaded.ok && loaded.draft.revision).toBeGreaterThan(1);
    });

    it("goes to the browser's store when the copy left review another way", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "approved", isPublic: true })],
      });

      await expect(store.withdraw(DRAFT_ID, 1)).resolves.toEqual({
        ok: true,
        revision: 2,
      });
      expect(remote.withdraw).not.toHaveBeenCalled();
      expect(await loadStatus(local)).toBe("draft");
    });

    it("goes to the browser's store when the draft has no copy", async () => {
      const { store, remote } = await setup({ isSent: true });

      await expect(store.withdraw(DRAFT_ID, 1)).resolves.toEqual({
        ok: true,
        revision: 2,
      });
      expect(remote.withdraw).not.toHaveBeenCalled();
    });
  });

  describe("readVersionTarget()", () => {
    const TARGET = { surveyId: "live", needsOwner: true, publishes: true };
    const fromApi = async (
      local: ReturnType<typeof createMemoryDraftStore>,
    ) => {
      const loaded = await local.load(DRAFT_ID);

      if (!loaded.ok) throw new Error("no draft");
      await local.save(
        {
          ...loaded.draft,
          source: { kind: "api", ref: "live", importedAt: "2026-12-13" },
        },
        loaded.draft.revision,
      );
    };

    it("asks the API about the quiz a draft read from it was read from", async () => {
      const { store, local, remote } = await setup();
      await fromApi(local);
      remote.versionTarget.mockResolvedValue(TARGET);

      await expect(store.readVersionTarget?.(DRAFT_ID)).resolves.toEqual(
        TARGET,
      );
      expect(remote.versionTarget).toHaveBeenCalledWith("live");
    });

    it("gives nothing for a draft with a copy of its own, or not read from the API", async () => {
      const { store, local, remote, map } = await setup();

      await expect(
        store.readVersionTarget?.(DRAFT_ID),
      ).resolves.toBeUndefined();

      await fromApi(local);
      map.set(DRAFT_ID, link({ status: "draft" }));

      await expect(
        store.readVersionTarget?.(DRAFT_ID),
      ).resolves.toBeUndefined();
      expect(remote.versionTarget).not.toHaveBeenCalled();
    });

    it("gives nothing when the API cannot say", async () => {
      const { store, local, remote } = await setup();
      await fromApi(local);
      remote.versionTarget.mockRejectedValue(new Error("network"));

      await expect(
        store.readVersionTarget?.(DRAFT_ID),
      ).resolves.toBeUndefined();
    });
  });

  describe("publishNewVersion()", () => {
    const fromApi = async (
      local: ReturnType<typeof createMemoryDraftStore>,
    ) => {
      const loaded = await local.load(DRAFT_ID);

      if (!loaded.ok) throw new Error("no draft");
      const saved = await local.save(
        {
          ...loaded.draft,
          source: { kind: "api", ref: "live", importedAt: "2026-12-13" },
        },
        loaded.draft.revision,
      );

      return saved.ok ? saved.revision : -1;
    };

    it("replaces the quiz, links the draft to the version and makes it wait", async () => {
      const { store, local, remote, map } = await setup();
      const revision = await fromApi(local);
      const version = link({ surveyId: "v2", status: "approved" });
      remote.publishVersion.mockResolvedValue({ ok: true, value: version });

      await expect(
        store.publishNewVersion?.(DRAFT_ID, revision, "Nowe pytania"),
      ).resolves.toEqual({
        ok: true,
        revision: revision + 1,
        surveyId: "v2",
        status: "approved",
      });
      expect(remote.publishVersion).toHaveBeenCalledWith(
        expect.objectContaining({ id: DRAFT_ID }),
        "live",
        "Nowe pytania",
      );
      expect(map.get(DRAFT_ID)).toBe(version);
      expect(await loadStatus(local)).toBe("in_review");

      const opened = await store.load(DRAFT_ID);

      expect(opened.ok && opened.draft.status).toBe("approved");
    });

    it.each([
      ["source-changed", "source-changed"],
      ["languages-changed", "languages-changed"],
      ["signed-out", "signed-out"],
      ["unreachable", "remote"],
    ] as const)(
      "answers %s as %s and leaves the draft as it was",
      async (error, expected) => {
        const { store, local, remote, map } = await setup();
        const revision = await fromApi(local);
        remote.publishVersion.mockResolvedValue(failure(error));

        await expect(
          store.publishNewVersion?.(DRAFT_ID, revision, "Powód"),
        ).resolves.toEqual({ ok: false, error: expected });
        expect(map.has(DRAFT_ID)).toBe(false);
        expect(await loadStatus(local)).toBe("draft");
      },
    );

    it("passes on that the admin became the quiz's owner before the failure", async () => {
      const { store, local, remote } = await setup();
      const revision = await fromApi(local);
      remote.publishVersion.mockResolvedValue({
        ok: false,
        error: "unreachable",
        ownerAssigned: true,
      });

      await expect(
        store.publishNewVersion?.(DRAFT_ID, revision, "Powód"),
      ).resolves.toEqual({ ok: false, error: "remote", ownerAssigned: true });
    });

    it("refuses a stale revision, a draft not read from the API and one that waits", async () => {
      const { store, local, remote } = await setup();

      await expect(
        store.publishNewVersion?.(DRAFT_ID, 0, "Powód"),
      ).resolves.toEqual({ ok: false, error: "remote" });

      const revision = await fromApi(local);

      await expect(
        store.publishNewVersion?.(DRAFT_ID, revision - 1, "Powód"),
      ).resolves.toEqual({ ok: false, error: "conflict" });

      await local.requestReview(DRAFT_ID, revision);

      await expect(
        store.publishNewVersion?.(DRAFT_ID, revision + 1, "Powód"),
      ).resolves.toEqual({ ok: false, error: "in-review" });
      await expect(
        store.publishNewVersion?.("missing", 0, "Powód"),
      ).resolves.toEqual({ ok: false, error: "not-found" });
      expect(remote.publishVersion).not.toHaveBeenCalled();
    });
  });

  describe("readPublication()", () => {
    it("gives the copy of a sent draft as this browser knows it", async () => {
      const { store, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link({ surveyId: "s1", status: "in_review" }));

      await expect(store.readPublication?.(DRAFT_ID)).resolves.toEqual({
        surveyId: "s1",
        isPublic: false,
        status: "in_review",
      });
      expect(remote.statuses).not.toHaveBeenCalled();
    });

    it("gives nothing for a draft never sent, or a link that cannot be read", async () => {
      const { store, links } = await setup();

      await expect(store.readPublication?.(DRAFT_ID)).resolves.toBeUndefined();

      links.get.mockRejectedValue(new Error("storage"));

      await expect(store.readPublication?.(DRAFT_ID)).resolves.toBeUndefined();
    });
  });

  describe("list()", () => {
    it("does not ask the API when no draft was sent", async () => {
      const { store, remote } = await setup();

      const summaries = await store.list();

      expect(summaries.map(({ id }) => id)).toEqual([DRAFT_ID]);
      expect(summaries[0].publication).toBeUndefined();
      expect(remote.statuses).not.toHaveBeenCalled();
    });

    it("shows the copy of a sent draft, asking for the status of that copy", async () => {
      const { store, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link({ surveyId: "s1" }));

      const [summary] = await store.list();

      expect(remote.statuses).toHaveBeenCalledWith(["s1"]);
      expect(summary).toMatchObject({
        status: "in_review",
        publication: { surveyId: "s1", isPublic: false },
      });
    });

    it("shows an approved copy as approved and public", async () => {
      const { store, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "approved", isPublic: true })],
      });

      const [summary] = await store.list();

      expect(summary).toMatchObject({
        status: "approved",
        publication: { surveyId: "s1", isPublic: true },
      });
    });

    it("gives back a draft a reviewer returned, with the note", async () => {
      const { store, local, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "draft", reviewNote: "Fix the axes" })],
      });

      const [summary] = await store.list();

      expect(summary).toMatchObject({
        status: "draft",
        reviewNote: "Fix the axes",
      });
      expect(map.get(DRAFT_ID)).toMatchObject({ status: "draft" });
      expect(await loadStatus(local)).toBe("draft");
    });

    it("gives back a draft the review rejected, with the reason", async () => {
      const { store, local, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "rejected", reviewNote: "Obraża." })],
      });

      const [summary] = await store.list();

      expect(summary).toMatchObject({
        status: "draft",
        reviewNote: "Obraża.",
        publication: { status: "rejected" },
      });
      expect(await loadStatus(local)).toBe("draft");
    });

    it("lists the drafts as they are when the links cannot be read", async () => {
      const { store, links } = await setup();
      links.list.mockRejectedValue(new Error("storage"));

      await expect(store.list()).resolves.toHaveLength(1);
    });

    it.each([
      ["a refusal", () => Promise.resolve(failure("signed-out"))],
      ["a failure", () => Promise.reject(new Error("down"))],
    ])(
      "leaves things as they were after %s of the statuses",
      async (_, answer) => {
        const { store, map, remote } = await setup({ isSent: true });
        map.set(DRAFT_ID, link());
        remote.statuses.mockImplementation(answer);

        const [summary] = await store.list();

        expect(summary).toMatchObject({
          status: "in_review",
          publication: { surveyId: "s1" },
        });
        expect(map.get(DRAFT_ID)?.status).toBe("in_review");
      },
    );

    describe("given an API that is slow to answer", () => {
      beforeEach(() => {
        vi.useFakeTimers();
      });

      it("gives up after the timeout and leaves things as they were", async () => {
        const { store, map, remote } = await setup({ isSent: true });
        map.set(DRAFT_ID, link());
        remote.statuses.mockReturnValue(new Promise(() => undefined));

        const listed = store.list();
        await vi.advanceTimersByTimeAsync(PUBLICATION_STATUS_TIMEOUT_MS);

        await expect(listed).resolves.toMatchObject([
          { status: "in_review", publication: { surveyId: "s1" } },
        ]);
      });
    });
  });

  describe("load()", () => {
    it("opens a draft that has no copy as it is", async () => {
      const { store } = await setup();

      await expect(store.load(DRAFT_ID)).resolves.toMatchObject({
        ok: true,
        draft: { status: "draft" },
      });
    });

    it("opens a draft whose copy waits for review as it is", async () => {
      const { store, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());

      await expect(store.load(DRAFT_ID)).resolves.toMatchObject({
        ok: true,
        draft: { status: "in_review" },
      });
    });

    it("opens a draft whose copy was approved as approved", async () => {
      const { store, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "approved", isPublic: true })],
      });

      await expect(store.load(DRAFT_ID)).resolves.toMatchObject({
        ok: true,
        draft: { status: "approved" },
      });
    });

    it("opens a draft whose copy its newer version replaced as approved", async () => {
      const { store, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link({ status: "approved" }));
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "replaced", isPublic: true })],
      });

      await expect(store.load(DRAFT_ID)).resolves.toMatchObject({
        ok: true,
        draft: { status: "approved" },
      });
    });

    it("fails as the browser's store does for a draft that is not there", async () => {
      const { store, map, remote } = await setup();
      map.set("missing", link({ draftId: "missing" }));
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "approved" })],
      });

      await expect(store.load("missing")).resolves.toEqual({
        ok: false,
        error: "not-found",
      });
    });
  });

  describe("remove()", () => {
    it("takes back a copy that waits for review and forgets the link", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      const copy = link();
      map.set(DRAFT_ID, copy);
      remote.withdraw.mockResolvedValue({
        ok: true,
        value: link({ status: "draft" }),
      });

      await store.remove(DRAFT_ID);

      expect(remote.withdraw).toHaveBeenCalledWith(copy);
      expect(map.has(DRAFT_ID)).toBe(false);
      expect(await local.load(DRAFT_ID)).toEqual({
        ok: false,
        error: "not-found",
      });
    });

    it.each<[string, (remote: ReturnType<typeof createRemote>) => void]>([
      [
        "refuses",
        (remote) => remote.withdraw.mockResolvedValue(failure("not-draft")),
      ],
      [
        "cannot be reached",
        (remote) => remote.withdraw.mockRejectedValue(new Error("down")),
      ],
    ])(
      "keeps the draft and its link when the API %s to take the copy back",
      async (_, answer) => {
        const { store, local, remote, map } = await setup({ isSent: true });
        const copy = link();
        map.set(DRAFT_ID, copy);
        answer(remote);

        await expect(store.remove(DRAFT_ID)).rejects.toThrow();

        expect(map.get(DRAFT_ID)).toBe(copy);
        expect(await loadStatus(local)).toBe("in_review");
      },
    );

    it("deletes the copy it took back from the account", async () => {
      const { store, remote, map } = await setup({ isSent: true });
      const back = link({ status: "draft" });
      map.set(DRAFT_ID, link());
      remote.withdraw.mockResolvedValue({ ok: true, value: back });

      await store.remove(DRAFT_ID);

      expect(remote.remove).toHaveBeenCalledWith(back);
    });

    it("remembers a copy it took back when deleting it fails, so a retry deletes it", async () => {
      const { store, remote, map } = await setup({ isSent: true });
      const back = link({ status: "draft" });
      map.set(DRAFT_ID, link());
      remote.withdraw.mockResolvedValue({ ok: true, value: back });
      remote.remove.mockResolvedValueOnce(failure("unreachable"));

      await expect(store.remove(DRAFT_ID)).rejects.toThrow();
      expect(map.get(DRAFT_ID)).toBe(back);

      await store.remove(DRAFT_ID);

      expect(remote.withdraw).toHaveBeenCalledTimes(1);
      expect(remote.remove).toHaveBeenLastCalledWith(back);
      expect(map.has(DRAFT_ID)).toBe(false);
    });

    it.each(["draft", "back_for_fixes"] as const)(
      "deletes a copy that is %s from the account",
      async (status) => {
        const { store, local, remote, map } = await setup();
        const copy = link({ status });
        map.set(DRAFT_ID, copy);

        await store.remove(DRAFT_ID);

        expect(remote.remove).toHaveBeenCalledWith(copy);
        expect(map.has(DRAFT_ID)).toBe(false);
        expect(await loadStatus(local)).toBe("not-found");
      },
    );

    it.each<[string, (remote: ReturnType<typeof createRemote>) => void]>([
      [
        "does not answer",
        (remote) => remote.remove.mockResolvedValue(failure("unreachable")),
      ],
      [
        "cannot be reached",
        (remote) => remote.remove.mockRejectedValue(new Error("down")),
      ],
    ])(
      "keeps the draft and its link when the API %s to delete the copy",
      async (_, answer) => {
        const { store, local, remote, map } = await setup();
        const copy = link({ status: "draft" });
        map.set(DRAFT_ID, copy);
        answer(remote);

        await expect(store.remove(DRAFT_ID)).rejects.toThrow();

        expect(map.get(DRAFT_ID)).toBe(copy);
        expect(await loadStatus(local)).toBe("draft");
      },
    );

    it.each(["signed-out", "not-draft", "forbidden"] as const)(
      "deletes only the draft when the API refuses the delete (%s)",
      async (error) => {
        const { store, local, remote, map } = await setup();
        map.set(DRAFT_ID, link({ status: "draft" }));
        remote.remove.mockResolvedValue(failure(error));

        await store.remove(DRAFT_ID);

        expect(map.has(DRAFT_ID)).toBe(false);
        expect(await loadStatus(local)).toBe("not-found");
      },
    );

    it.each(["approved", "rejected", "removed"] as const)(
      "leaves a copy that is %s where it is",
      async (status) => {
        const { store, remote, map } = await setup();
        map.set(DRAFT_ID, link({ status }));

        await store.remove(DRAFT_ID);

        expect(remote.withdraw).not.toHaveBeenCalled();
        expect(remote.remove).not.toHaveBeenCalled();
        expect(map.has(DRAFT_ID)).toBe(false);
      },
    );

    it("removes a draft with no copy without touching the links", async () => {
      const { store, local, links } = await setup();

      await store.remove(DRAFT_ID);

      expect(links.remove).not.toHaveBeenCalled();
      expect(await loadStatus(local)).toBe("not-found");
    });

    it("removes the draft when the link cannot be removed", async () => {
      const { store, local, map, links } = await setup();
      map.set(DRAFT_ID, link({ status: "draft" }));
      links.remove.mockRejectedValue(new Error("storage"));

      await store.remove(DRAFT_ID);

      expect(await loadStatus(local)).toBe("not-found");
    });
  });

  describe("createLinked()", () => {
    it("creates the draft and links it to the survey it continues", async () => {
      const { local, links, map } = createLinksAndLocal();
      const store = createPublishingDraftStore(local, createRemote(), links);
      const draft = { ...createTestDraft(), id: "d-new" };

      await expect(store.createLinked?.(draft, "s-new")).resolves.toMatchObject(
        { ok: true },
      );
      expect(await local.load("d-new")).toMatchObject({ ok: true });
      expect(map.get("d-new")).toMatchObject({
        draftId: "d-new",
        surveyId: "s-new",
        status: "draft",
      });
    });

    it("links nothing when the draft cannot be stored", async () => {
      const { local, links, map } = createLinksAndLocal();
      const store = createPublishingDraftStore(local, createRemote(), links);

      await local.create(createTestDraft());

      await expect(
        store.createLinked?.(createTestDraft(), "s-new"),
      ).resolves.toMatchObject({ ok: false });
      expect(map.size).toBe(0);
    });

    it("keeps no draft when the link cannot be stored", async () => {
      const { local, links } = createLinksAndLocal();
      links.put.mockRejectedValue(new Error("storage"));
      const store = createPublishingDraftStore(local, createRemote(), links);

      await expect(
        store.createLinked?.(createTestDraft(), "s-new"),
      ).resolves.toEqual({ ok: false, error: "storage" });
      expect(await local.load(DRAFT_ID)).toMatchObject({ ok: false });
    });

    it("keeps no draft the API could not hold", async () => {
      const { local, links, map } = createLinksAndLocal();
      const store = createPublishingDraftStore(local, createRemote(), links);
      const draft = createTestDraft();

      await expect(
        store.createLinked?.(
          { ...draft, languages: { default: "de", supported: ["de"] } },
          "s-new",
        ),
      ).resolves.toEqual({ ok: false, error: "unsupported-language" });
      expect(await local.load(DRAFT_ID)).toMatchObject({ ok: false });
      expect(map.size).toBe(0);
    });
  });

  describe("the rest of the store", () => {
    it("is the browser's store's own", async () => {
      const { store, local } = await setup();

      expect(store.create).toBe(local.create);
      expect(store.save).toBe(local.save);
      expect(store.subscribe).toBe(local.subscribe);
    });
  });
});
