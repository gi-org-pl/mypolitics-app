import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  ACCOUNT_PULL_TIMEOUT_MS,
  PUBLICATION_STATUS_TIMEOUT_MS,
} from "@/constants/draft-store";
import { AccountUnreachableError } from "@/services/draft-store/utils/publication/AccountUnreachableError";
import type { DraftSummary, QuizDraftStore } from "@/types/draft-store";
import type {
  DraftRemote,
  PublicationLink,
  PublicationLinks,
  RemoteError,
  RemoteResult,
  RemoteStatus,
  SurveyPayload,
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

// What a copy was last written with; its content does not matter here.
const SENT: SurveyPayload = {
  fields: {
    title: { pl: "Tytuł" },
    description: { pl: "Tytuł" },
    type: "COMMUNITY",
    isPublic: false,
    averageFinishTime: 1,
    supportedLanguages: ["pl"],
    defaultLanguage: "pl",
  },
  categories: [],
  orientations: [],
  questions: [],
  axes: [],
  sections: [],
};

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
  save: vi.fn<DraftRemote["save"]>(),
  inspect: vi.fn<DraftRemote["inspect"]>().mockResolvedValue(undefined),
  read: vi.fn<DraftRemote["read"]>(),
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
        expect.any(Function),
      );
      expect(map.get(DRAFT_ID)).toEqual({ ...copy, syncedRevision: 0 });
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
        expect.any(Function),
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
      expect(remote.publish).toHaveBeenCalledWith(
        expect.anything(),
        undefined,
        expect.any(Function),
      );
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
      ["moved-on", "account-conflict"],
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

  describe("requestReview() given a page left in the middle of the send", () => {
    it("remembers the new survey, also when the browser refuses to store it", async () => {
      const { store, remote, links, map } = await setup();
      const started = link({ status: "draft", sent: null, attempt: SENT });
      const copy = link({ surveyId: started.surveyId, sent: SENT });
      remote.publish.mockImplementation(async (_draft, _link, onProgress) => {
        onProgress?.(started);

        return { ok: true, value: copy };
      });
      links.put.mockRejectedValueOnce(new Error("quota"));

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toMatchObject({
        ok: true,
      });
      expect(links.put).toHaveBeenNthCalledWith(1, {
        ...started,
        syncedRevision: 0,
      });
      expect(map.get(DRAFT_ID)).toEqual({ ...copy, syncedRevision: 0 });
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
      expect(map.get(DRAFT_ID)).toEqual({ ...copy, syncedRevision: 0 });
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
        expect.any(Function),
      );
      expect(map.get(DRAFT_ID)).toEqual({ ...sent, syncedRevision: 0 });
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

  describe("requestReview() given a copy another device may have changed", () => {
    const known = (overrides: Partial<PublicationLink> = {}) =>
      link({ status: "draft", sent: SENT, fingerprint: "f1", ...overrides });

    it.each([
      ["changed", known(), { status: "draft", fingerprint: "f9" }],
      ["sent for review", known(), { status: "in_review", fingerprint: "f1" }],
      [
        "changed and sent for review, which this browser has read",
        known({ status: "in_review" }),
        { status: "in_review", fingerprint: "f9" },
      ],
    ] as const)(
      "is a conflict over a copy another device %s, and writes nothing",
      async (_, stored, copy) => {
        const { store, local, remote, map } = await setup();
        map.set(DRAFT_ID, stored);
        remote.inspect.mockResolvedValue(copy);

        await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
          ok: false,
          error: "account-conflict",
        });
        expect(remote.withdraw).not.toHaveBeenCalled();
        expect(remote.publish).not.toHaveBeenCalled();
        expect(map.get(DRAFT_ID)).toBe(stored);
        expect(await loadStatus(local)).toBe("draft");
      },
    );

    it.each([
      ["is as this browser left it", { status: "draft", fingerprint: "f1" }],
      ["cannot be read", undefined],
    ] as const)("sends over a copy that %s", async (_, copy) => {
      const { store, remote, map } = await setup();
      map.set(DRAFT_ID, known());
      remote.inspect.mockResolvedValue(copy);
      remote.publish.mockResolvedValue({ ok: true, value: link() });

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: true,
        revision: 1,
      });
    });

    it("takes back a copy in review with the content this browser wrote", async () => {
      const { store, remote, map } = await setup();
      const waiting = known({ status: "in_review" });
      map.set(DRAFT_ID, waiting);
      remote.inspect.mockResolvedValue({
        status: "in_review",
        fingerprint: "f1",
      });
      remote.withdraw.mockResolvedValue({ ok: true, value: known() });
      remote.publish.mockResolvedValue({ ok: true, value: waiting });

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: true,
        revision: 1,
      });
      expect(remote.withdraw).toHaveBeenCalledWith(waiting);
    });
  });

  describe("requestReview() given a browser that does not store the link", () => {
    const setupRefusing = async (stored?: PublicationLink) => {
      const created = await setup();
      const sent = link({ sent: SENT });
      const back = link({ status: "draft", sent: SENT });
      if (stored) created.map.set(DRAFT_ID, stored);
      created.remote.publish.mockResolvedValue({ ok: true, value: sent });
      created.remote.withdraw.mockResolvedValue({ ok: true, value: back });
      created.links.put.mockRejectedValue(new Error("storage"));

      return { ...created, sent, back };
    };

    it("takes a new survey back and deletes it, so the next send makes no second one", async () => {
      const { store, local, remote, sent, back } = await setupRefusing();

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "storage",
      });
      expect(remote.withdraw).toHaveBeenCalledWith(sent);
      expect(remote.remove).toHaveBeenCalledWith(back);
      expect(await loadStatus(local)).toBe("draft");
    });

    it("takes back a copy it knew before and does not delete it", async () => {
      const { store, remote, sent } = await setupRefusing(
        link({ status: "draft" }),
      );

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "storage",
      });
      expect(remote.withdraw).toHaveBeenCalledWith(sent);
      expect(remote.remove).not.toHaveBeenCalled();
    });

    it("does not delete a new survey the API leaves in review", async () => {
      const { store, remote } = await setupRefusing();
      remote.withdraw.mockResolvedValue(failure("unreachable"));

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "storage",
      });
      expect(remote.remove).not.toHaveBeenCalled();
    });

    it("answers that the draft changed while the copy was sent", async () => {
      const { store, local, remote, links } = await setupRefusing();
      links.put.mockReset();
      links.put.mockResolvedValueOnce(undefined);
      links.put.mockRejectedValue(new Error("storage"));
      remote.publish.mockImplementation(async (draft) => {
        await local.save(draft, 0);

        return { ok: true, value: link() };
      });

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "conflict",
        revision: 1,
      });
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

    it("takes the draft back when the browser does not store the link", async () => {
      const { store, local, remote, links, map } = await setup({
        isSent: true,
      });
      map.set(DRAFT_ID, link());
      remote.withdraw.mockResolvedValue({
        ok: true,
        value: link({ status: "draft" }),
      });
      links.put.mockRejectedValue(new Error("storage"));

      await expect(store.withdraw(DRAFT_ID, 1)).resolves.toEqual({
        ok: true,
        revision: 2,
      });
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

  describe("remove() given a save to the account", () => {
    it("saves nothing of a draft deleted before its waiting save", async () => {
      const { store, remote, map } = await setup();

      const removing = store.remove(DRAFT_ID);
      const saving = store.syncToAccount?.(DRAFT_ID);

      await removing;
      await expect(saving).resolves.toBe("off");
      expect(remote.save).not.toHaveBeenCalled();
      expect(map.has(DRAFT_ID)).toBe(false);
    });

    it("deletes the copy a save was writing when the draft was deleted", async () => {
      const { store, local, remote, map } = await setup();
      const copy = link({ status: "draft", sent: SENT });
      let finish: () => void = () => undefined;
      remote.save.mockImplementation(
        () =>
          new Promise((resolve) => {
            finish = () => resolve({ ok: true, value: copy });
          }),
      );

      const saving = store.syncToAccount?.(DRAFT_ID);
      await vi.waitFor(() => expect(remote.save).toHaveBeenCalled());
      const removing = store.remove(DRAFT_ID);
      finish();
      await Promise.all([saving, removing]);

      expect(remote.remove).toHaveBeenCalledWith(
        expect.objectContaining({ surveyId: "s1" }),
      );
      expect(map.has(DRAFT_ID)).toBe(false);
      expect(await loadStatus(local)).toBe("not-found");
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

    it("still goes through after a failure with a save to the account in between", async () => {
      const { store, local, remote, map } = await setup();
      const revision = await fromApi(local);
      remote.publishVersion.mockResolvedValueOnce(failure("unreachable"));
      remote.save.mockResolvedValue(failure("forbidden"));
      remote.versionTarget.mockResolvedValue({
        surveyId: "live",
        needsOwner: false,
        publishes: true,
      });

      await store.publishNewVersion?.(DRAFT_ID, revision, "Nowe pytania");

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("off");
      expect(map.has(DRAFT_ID)).toBe(false);
      await expect(store.readVersionTarget?.(DRAFT_ID)).resolves.toMatchObject({
        surveyId: "live",
      });

      const version = link({ surveyId: "v2", status: "approved" });
      remote.publishVersion.mockResolvedValue({ ok: true, value: version });

      await expect(
        store.publishNewVersion?.(DRAFT_ID, revision, "Nowe pytania"),
      ).resolves.toMatchObject({ ok: true, surveyId: "v2" });
      expect(remote.publishVersion).toHaveBeenLastCalledWith(
        expect.objectContaining({ id: DRAFT_ID }),
        "live",
        "Nowe pytania",
      );
    });

    it("makes the draft wait when the browser does not store the version's link", async () => {
      const { store, local, remote, links } = await setup();
      const revision = await fromApi(local);
      remote.publishVersion.mockResolvedValue({
        ok: true,
        value: link({ surveyId: "v2", status: "approved" }),
      });
      links.put.mockRejectedValue(new Error("storage"));

      await expect(
        store.publishNewVersion?.(DRAFT_ID, revision, "Nowe pytania"),
      ).resolves.toMatchObject({ ok: true, surveyId: "v2" });
      expect(await loadStatus(local)).toBe("in_review");
    });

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
    // The list as it is once the API has answered.
    const listUpdated = (store: QuizDraftStore) =>
      new Promise<DraftSummary[]>((resolve) => {
        void store.list(resolve);
      });

    it("does not ask the API when no draft was sent", async () => {
      const { store, remote } = await setup();

      const summaries = await store.list(vi.fn());

      expect(summaries.map(({ id }) => id)).toEqual([DRAFT_ID]);
      expect(summaries[0].publication).toBeUndefined();
      expect(remote.statuses).not.toHaveBeenCalled();
    });

    it("does not ask the API for a caller that takes no update", async () => {
      const { store, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());

      await expect(store.list()).resolves.toMatchObject([
        { status: "in_review", publication: { surveyId: "s1" } },
      ]);
      expect(remote.statuses).not.toHaveBeenCalled();
    });

    it("shows the copy of a sent draft, asking for the status of that copy", async () => {
      const { store, remote, map } = await setup({ isSent: true });
      map.set(DRAFT_ID, link({ surveyId: "s1" }));

      const [summary] = await store.list(vi.fn());

      expect(remote.statuses).toHaveBeenCalledWith(["s1"]);
      expect(summary).toMatchObject({
        status: "in_review",
        publication: { surveyId: "s1", isPublic: false },
      });
    });

    it("lists the drafts while the API has not answered, and again once it has", async () => {
      const { store, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      let answer: (statuses: RemoteResult<RemoteStatus[]>) => void = () =>
        undefined;
      remote.statuses.mockReturnValue(
        new Promise((resolve) => {
          answer = resolve;
        }),
      );
      const onStatusChange = vi.fn();

      await expect(store.list(onStatusChange)).resolves.toMatchObject([
        { status: "in_review", publication: { status: "in_review" } },
      ]);
      expect(onStatusChange).not.toHaveBeenCalled();

      answer({
        ok: true,
        value: [statusOf({ status: "approved", isPublic: true })],
      });

      await vi.waitFor(() =>
        expect(onStatusChange).toHaveBeenCalledExactlyOnceWith([
          expect.objectContaining({
            status: "approved",
            publication: expect.objectContaining({
              surveyId: "s1",
              isPublic: true,
            }),
          }),
        ]),
      );
    });

    it("gives back a draft a reviewer returned, with the note", async () => {
      const { store, local, map, remote } = await setup({ isSent: true });
      map.set(DRAFT_ID, link());
      remote.statuses.mockResolvedValue({
        ok: true,
        value: [statusOf({ status: "draft", reviewNote: "Fix the axes" })],
      });

      const [summary] = await listUpdated(store);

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

      const [summary] = await listUpdated(store);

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

      await expect(store.list(vi.fn())).resolves.toHaveLength(1);
    });

    describe("given a draft that changes here before the API answers", () => {
      // The status the API had read before the change.
      const listThenAnswer = async (
        { store, remote }: Awaited<ReturnType<typeof setup>>,
        change: () => Promise<unknown>,
        status: RemoteStatus,
      ) => {
        let answer: (statuses: RemoteResult<RemoteStatus[]>) => void = () =>
          undefined;
        remote.statuses.mockReturnValueOnce(
          new Promise((resolve) => {
            answer = resolve;
          }),
        );
        const onStatusChange = vi.fn();

        await store.list(onStatusChange);
        await change();
        answer({ ok: true, value: [status] });
        await vi.waitFor(() => expect(onStatusChange).toHaveBeenCalledOnce());

        return onStatusChange.mock.calls[0][0] as DraftSummary[];
      };

      it("keeps a deleted draft deleted", async () => {
        const given = await setup();
        given.map.set(DRAFT_ID, link({ status: "draft" }));

        const summaries = await listThenAnswer(
          given,
          () => given.store.remove(DRAFT_ID),
          statusOf({ status: "draft", reviewNote: "Note" }),
        );

        expect(summaries).toEqual([]);
        expect(given.map.has(DRAFT_ID)).toBe(false);
      });

      it("keeps a draft sent for review in review", async () => {
        const given = await setup();
        given.map.set(DRAFT_ID, link({ status: "draft" }));
        given.remote.publish.mockResolvedValue({ ok: true, value: link() });

        const summaries = await listThenAnswer(
          given,
          async () => {
            given.remote.statuses.mockResolvedValueOnce({
              ok: true,
              value: [statusOf({ status: "draft" })],
            });
            await given.store.requestReview(DRAFT_ID, 0);
          },
          statusOf({ status: "draft", reviewNote: "Note" }),
        );

        expect(summaries).toMatchObject([
          { status: "in_review", publication: { status: "in_review" } },
        ]);
        expect(await loadStatus(given.local)).toBe("in_review");
      });
    });

    describe("given no news from the API", () => {
      beforeEach(() => {
        vi.useFakeTimers();
      });

      it.each<[string, () => ReturnType<DraftRemote["statuses"]>]>([
        ["the same status", async () => ({ ok: true, value: [statusOf()] })],
        ["a refusal", async () => failure("signed-out")],
        ["a failure", () => Promise.reject(new Error("down"))],
        ["no answer in time", () => new Promise(() => undefined)],
      ])("leaves things as they were after %s", async (_, answer) => {
        const { store, map, remote } = await setup({ isSent: true });
        map.set(DRAFT_ID, link());
        remote.statuses.mockImplementation(answer);
        const onStatusChange = vi.fn();

        await expect(store.list(onStatusChange)).resolves.toMatchObject([
          { status: "in_review", publication: { surveyId: "s1" } },
        ]);
        await vi.advanceTimersByTimeAsync(PUBLICATION_STATUS_TIMEOUT_MS);

        expect(onStatusChange).not.toHaveBeenCalled();
        expect(map.get(DRAFT_ID)?.status).toBe("in_review");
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

    it.each(["refused", "forbidden", "signed-out", "not-draft"] as const)(
      "deletes the draft when the API does not take the copy back (%s)",
      async (error) => {
        const { store, local, remote, map } = await setup({ isSent: true });
        const copy = link();
        map.set(DRAFT_ID, copy);
        remote.withdraw.mockResolvedValue(failure(error));

        await expect(store.remove(DRAFT_ID)).resolves.toBeUndefined();

        expect(remote.remove).toHaveBeenCalledWith(copy);
        expect(map.has(DRAFT_ID)).toBe(false);
        expect(await loadStatus(local)).toBe("not-found");
      },
    );

    it("keeps the draft and its link when the API cannot be reached", async () => {
      const { store, local, remote, map } = await setup({ isSent: true });
      const copy = link();
      map.set(DRAFT_ID, copy);
      remote.withdraw.mockResolvedValue(failure("unreachable"));

      await expect(store.remove(DRAFT_ID)).rejects.toThrow(
        AccountUnreachableError,
      );

      expect(remote.remove).not.toHaveBeenCalled();
      expect(map.get(DRAFT_ID)).toBe(copy);
      expect(await loadStatus(local)).toBe("in_review");
    });

    it.each([
      ["forbidden", "forbidden"], // still in review: not a draft to delete
      ["not-draft", "not-draft"], // published or rejected meanwhile
    ] as const)(
      "says why a copy that was not taken back stays (%s)",
      async (error, reason) => {
        const { store, local, remote, map } = await setup({ isSent: true });
        map.set(DRAFT_ID, link());
        remote.withdraw.mockResolvedValue(failure(error));
        remote.remove.mockResolvedValue(failure("not-draft"));

        await expect(store.remove(DRAFT_ID)).resolves.toBe(reason);

        expect(await loadStatus(local)).toBe("not-found");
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

        await expect(store.remove(DRAFT_ID)).rejects.toThrow(
          AccountUnreachableError,
        );

        expect(map.get(DRAFT_ID)).toBe(copy);
        expect(await loadStatus(local)).toBe("draft");
      },
    );

    it.each(["signed-out", "not-draft", "forbidden", "refused"] as const)(
      "deletes only the draft when the API refuses the delete (%s), and says so",
      async (error) => {
        const { store, local, remote, map } = await setup();
        map.set(DRAFT_ID, link({ status: "draft" }));
        remote.remove.mockResolvedValue(failure(error));

        await expect(store.remove(DRAFT_ID)).resolves.toBe(error);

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

    it("removes a draft with no copy without touching the links or the API", async () => {
      const { store, local, remote, links } = await setup();

      await store.remove(DRAFT_ID);

      expect(links.remove).not.toHaveBeenCalled();
      expect(remote.withdraw).not.toHaveBeenCalled();
      expect(remote.remove).not.toHaveBeenCalled();
      expect(await loadStatus(local)).toBe("not-found");
    });

    it("leaves the published quiz a draft was read from alone", async () => {
      const local = createMemoryDraftStore();
      const remote = createRemote();
      const store = createPublishingDraftStore(
        local,
        remote,
        createLinks().links,
      );
      await local.create({
        ...createTestDraft(),
        source: { kind: "api", ref: "live-quiz", importedAt: "2026-12-01" },
      });

      await store.remove(DRAFT_ID);

      expect(remote.withdraw).not.toHaveBeenCalled();
      expect(remote.remove).not.toHaveBeenCalled();
      expect(await loadStatus(local)).toBe("not-found");
    });

    it("does not make a copy again for a save still waiting for its turn", async () => {
      const { store, remote, map } = await setup();
      map.set(DRAFT_ID, link({ status: "draft" }));
      remote.remove.mockResolvedValue(failure("forbidden"));

      const removed = store.remove(DRAFT_ID);
      const synced = store.syncToAccount?.(DRAFT_ID);

      await removed;
      await expect(synced).resolves.toBe("off");
      expect(remote.save).not.toHaveBeenCalled();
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

  describe("createLinked() given a survey the account can read", () => {
    it("remembers what the account holds and that it has the draft", async () => {
      const { local, links, map } = createLinksAndLocal();
      const remote = createRemote();
      remote.inspect.mockResolvedValue({ status: "draft", fingerprint: "f1" });
      const store = createPublishingDraftStore(local, remote, links);

      await store.createLinked?.(
        { ...createTestDraft(), id: "d-new" },
        "s-new",
      );

      expect(remote.inspect).toHaveBeenCalledWith("s-new");
      expect(map.get("d-new")).toMatchObject({
        syncedRevision: 0,
        fingerprint: "f1",
      });
    });
  });

  describe("requestReview() given a quiz the API finds incomplete", () => {
    it("keeps the draft, remembers the copy and gives the problems in the draft's terms", async () => {
      const { store, local, remote, map } = await setup();
      const copy = link({
        status: "draft",
        sent: null,
        questionIds: { "draft-q": "api-q" },
      });
      remote.publish.mockResolvedValue({
        ok: false,
        error: "not-ready",
        link: copy,
        problems: [
          { code: "missing_translation", path: "questions.api-q.text.en" },
        ],
      });

      await expect(store.requestReview(DRAFT_ID, 0)).resolves.toEqual({
        ok: false,
        error: "not-ready",
        problems: [
          {
            code: "missing_translation",
            entity: "question",
            entityId: "draft-q",
            field: "text",
          },
        ],
      });
      expect(map.get(DRAFT_ID)).toEqual({ ...copy, syncedRevision: 0 });
      expect(await loadStatus(local)).toBe("draft");
    });
  });

  describe("readAccountSync()", () => {
    it("is pending for a draft made here and never changed, off for one kept here from before", async () => {
      const { store, local } = await setup();

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("pending");

      await local.save(createTestDraft(), 0);

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("off");
    });

    it("is off for a copy sent before the account kept drafts, until its next change", async () => {
      const { store, map } = await setup();
      map.set(DRAFT_ID, link({ status: "draft", sent: SENT }));

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("off");
    });

    it("is saved while the account has every change, pending after another", async () => {
      const { store, local, map } = await setup();
      map.set(
        DRAFT_ID,
        link({ status: "draft", sent: SENT, syncedRevision: 0 }),
      );

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("saved");

      await local.save(createTestDraft(), 0);

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("pending");
    });

    it("is pending while the copy leaves out something of the draft", async () => {
      const { store, map } = await setup();
      map.set(
        DRAFT_ID,
        link({
          status: "draft",
          sent: SENT,
          syncedRevision: 0,
          isPartial: true,
        }),
      );

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("pending");
    });

    it.each(["in_review", "approved", "rejected"] as const)(
      "is off for a copy that is %s",
      async (status) => {
        const { store, map } = await setup();
        map.set(DRAFT_ID, link({ status, sent: SENT, syncedRevision: 0 }));

        await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("off");
      },
    );

    it("is off for a draft waiting for review, or one that is not there", async () => {
      const { store } = await setup({ isSent: true });

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("off");
      await expect(store.readAccountSync?.("missing")).resolves.toBe("off");
    });
  });

  describe("syncToAccount()", () => {
    const saved = (overrides: Partial<PublicationLink> = {}) =>
      link({ status: "draft", sent: SENT, fingerprint: "f1", ...overrides });

    it("writes a first copy and remembers it with the revision it has", async () => {
      const { store, remote, map } = await setup();
      remote.save.mockResolvedValue({ ok: true, value: saved() });

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      expect(remote.save).toHaveBeenCalledWith(
        expect.objectContaining({ id: DRAFT_ID }),
        undefined,
        expect.any(Function),
      );
      expect(map.get(DRAFT_ID)).toEqual({ ...saved(), syncedRevision: 0 });
    });

    it("asks nothing when the account has every change", async () => {
      const { store, remote, map } = await setup();
      map.set(DRAFT_ID, saved({ syncedRevision: 0 }));

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      expect(remote.inspect).not.toHaveBeenCalled();
      expect(remote.save).not.toHaveBeenCalled();
    });

    it("updates a copy nobody else changed", async () => {
      const { store, local, remote, map } = await setup();
      const known = saved({ syncedRevision: 0 });
      map.set(DRAFT_ID, known);
      await local.save(createTestDraft(), 0);
      remote.inspect.mockResolvedValue({ status: "draft", fingerprint: "f1" });
      remote.save.mockResolvedValue({
        ok: true,
        value: saved({ fingerprint: "f2" }),
      });

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      expect(remote.save).toHaveBeenCalledWith(
        expect.anything(),
        known,
        expect.any(Function),
      );
      expect(map.get(DRAFT_ID)).toMatchObject({
        fingerprint: "f2",
        syncedRevision: 1,
      });
    });

    it.each([
      ["changed by another device", { status: "draft", fingerprint: "f9" }],
      [
        "sent for review from another device",
        { status: "in_review", fingerprint: "f1" },
      ],
    ] as const)("stops with a conflict over a copy %s", async (_, copy) => {
      const { store, local, remote, map } = await setup();
      map.set(DRAFT_ID, saved({ syncedRevision: 0 }));
      await local.save(createTestDraft(), 0);
      remote.inspect.mockResolvedValue(copy);

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("conflict");
      expect(remote.save).not.toHaveBeenCalled();
    });

    it("stops with a conflict over a copy it has read as waiting for review with other content", async () => {
      const { store, remote, map } = await setup();
      map.set(DRAFT_ID, saved({ status: "in_review" }));
      remote.inspect.mockResolvedValue({
        status: "in_review",
        fingerprint: "f9",
      });

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("conflict");
      expect(remote.save).not.toHaveBeenCalled();
    });

    it("deletes a first copy whose link the browser does not store", async () => {
      const { store, remote, links } = await setup();
      const copy = saved();
      remote.save.mockResolvedValue({ ok: true, value: copy });
      links.put.mockRejectedValue(new Error("storage"));

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("failed");
      expect(remote.remove).toHaveBeenCalledWith(copy);
    });

    it.each([
      ["signed-out", "off"],
      ["forbidden", "off"],
      ["language", "off"],
      ["untitled", "off"],
      ["unreachable", "offline"],
      ["refused", "failed"],
      ["in-use", "failed"],
      ["moved-on", "conflict"],
    ] as const)("names a write refused as %s %s", async (error, state) => {
      const { store, remote } = await setup();
      remote.save.mockResolvedValue(failure(error));

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe(state);
    });

    it("keeps what is left of a write that broke off", async () => {
      const { store, remote, map } = await setup();
      const left = link({ status: "draft", sent: null });
      remote.save.mockResolvedValue(failure("unreachable", left));

      await store.syncToAccount?.(DRAFT_ID);

      expect(map.get(DRAFT_ID)).toBe(left);
    });

    it("goes on with a new survey the page was left in the middle of writing", async () => {
      const { store, local, remote, links, map } = await setup();
      const started = link({ status: "draft", sent: null, attempt: SENT });
      remote.save.mockImplementationOnce((_draft, _link, onProgress) => {
        onProgress?.(started);

        return new Promise(() => undefined);
      });

      void store.syncToAccount?.(DRAFT_ID);
      await vi.waitFor(() => expect(map.get(DRAFT_ID)).toBeDefined());

      const reopened = createPublishingDraftStore(local, remote, links);
      remote.save.mockResolvedValue({ ok: true, value: saved() });

      await expect(reopened.readAccountSync?.(DRAFT_ID)).resolves.toBe(
        "pending",
      );
      await expect(reopened.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      expect(remote.save).toHaveBeenLastCalledWith(
        expect.anything(),
        { ...started, syncedRevision: 0 },
        expect.any(Function),
      );
      expect(remote.remove).not.toHaveBeenCalled();
    });

    it("deletes the draft copy a new survey replaced", async () => {
      const { store, local, remote, map } = await setup();
      const replaced = saved({ surveyId: "s-old" });
      map.set(DRAFT_ID, replaced);
      await local.save(createTestDraft(), 0);
      remote.inspect.mockResolvedValue({ status: "draft", fingerprint: "f1" });
      remote.save.mockResolvedValue({
        ok: true,
        value: saved({ surveyId: "s-new", orphanedSurveyIds: ["s-old"] }),
      });

      await store.syncToAccount?.(DRAFT_ID);

      expect(remote.remove).toHaveBeenCalledWith(replaced);
      expect(map.get(DRAFT_ID)).toMatchObject({
        surveyId: "s-new",
        orphanedSurveyIds: [],
      });
    });

    it.each([
      ["deletes", "is as this browser left it", "f1", "f1", 1, []],
      ["keeps", "another device changed", "f1", "f9", 0, ["s-old"]],
      ["keeps", "nothing is known of", undefined, "f1", 0, ["s-old"]],
    ])(
      "%s a replaced copy that was never whole and %s",
      async (_, __, fingerprint, held, removals, orphanedSurveyIds) => {
        const { store, remote, map } = await setup();
        map.set(
          DRAFT_ID,
          saved({ surveyId: "s-old", sent: null, fingerprint }),
        );
        remote.inspect.mockResolvedValue({
          status: "draft",
          fingerprint: held,
        });
        remote.save.mockResolvedValue({
          ok: true,
          value: saved({ surveyId: "s-new", orphanedSurveyIds: ["s-old"] }),
        });

        await store.syncToAccount?.(DRAFT_ID);

        expect(remote.remove).toHaveBeenCalledTimes(removals);
        expect(map.get(DRAFT_ID)).toMatchObject({
          surveyId: "s-new",
          orphanedSurveyIds,
        });
      },
    );

    it("writes again after a write that broke off, though the draft has not changed", async () => {
      const { store, remote, map } = await setup();
      const broken = saved({ attempt: SENT, syncedRevision: 0 });
      map.set(DRAFT_ID, broken);
      remote.save.mockResolvedValue({ ok: true, value: saved() });

      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("pending");
      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("saved");
      expect(remote.inspect).not.toHaveBeenCalled();
      expect(remote.save).toHaveBeenCalledWith(
        expect.anything(),
        broken,
        expect.any(Function),
      );
      await expect(store.readAccountSync?.(DRAFT_ID)).resolves.toBe("saved");
    });

    it("keeps a copy the review closed", async () => {
      const { store, remote, map } = await setup();
      map.set(DRAFT_ID, link({ status: "rejected", sent: SENT }));
      remote.save.mockResolvedValue({
        ok: true,
        value: saved({ surveyId: "s-new", orphanedSurveyIds: ["s1"] }),
      });

      await store.syncToAccount?.(DRAFT_ID);

      expect(remote.remove).not.toHaveBeenCalled();
      expect(map.get(DRAFT_ID)).toMatchObject({ orphanedSurveyIds: ["s1"] });
    });

    it.each(["in_review", "approved", "replaced"] as const)(
      "leaves a copy that is %s to the review",
      async (status) => {
        const { store, remote, map } = await setup();
        map.set(DRAFT_ID, link({ status, sent: SENT }));

        await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("off");
        expect(remote.save).not.toHaveBeenCalled();
      },
    );

    it("saves nothing of a draft waiting for review", async () => {
      const { store, remote } = await setup({ isSent: true });

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("off");
      expect(remote.save).not.toHaveBeenCalled();
    });

    it("is failed when the write throws", async () => {
      const { store, remote } = await setup();
      remote.save.mockRejectedValue(new Error("boom"));

      await expect(store.syncToAccount?.(DRAFT_ID)).resolves.toBe("failed");
    });

    it("never writes the copy of one draft twice at a time", async () => {
      const { store, remote } = await setup();
      let release: () => void = () => undefined;
      remote.save.mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            release = () => resolve({ ok: true, value: saved() });
          }),
      );
      remote.publish.mockResolvedValue({ ok: true, value: link() });

      const syncing = store.syncToAccount?.(DRAFT_ID);
      const sending = store.requestReview(DRAFT_ID, 0);
      await vi.waitFor(() => expect(remote.save).toHaveBeenCalled());

      expect(remote.publish).not.toHaveBeenCalled();

      release();
      await syncing;
      await sending;

      expect(remote.publish).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ surveyId: "s1", syncedRevision: 0 }),
        expect.any(Function),
      );
    });
  });

  describe("pullFromAccount()", () => {
    const pulledContent = () => ({
      ...createTestDraft(),
      id: "s1",
      copies: [{ key: "title", lang: "pl", value: "Z innego urządzenia" }],
    });

    const setupLinked = async (
      copy: { status: PublicationLink["status"]; fingerprint: string } = {
        status: "draft",
        fingerprint: "f2",
      },
    ) => {
      const created = await setup();
      created.map.set(
        DRAFT_ID,
        link({
          status: "draft",
          sent: SENT,
          fingerprint: "f1",
          syncedRevision: 0,
        }),
      );
      created.remote.inspect.mockResolvedValue(copy);
      created.remote.read.mockResolvedValue({
        ok: true,
        value: pulledContent(),
      });

      return created;
    };

    it("takes the account's version another device made, keeping the draft's id", async () => {
      const { store, local, map } = await setupLinked();

      const pulled = await store.pullFromAccount?.(DRAFT_ID);

      expect(pulled).toMatchObject({
        id: DRAFT_ID,
        revision: 1,
        status: "draft",
        copies: pulledContent().copies,
      });
      expect(await local.load(DRAFT_ID)).toMatchObject({
        ok: true,
        draft: { revision: 1 },
      });
      expect(map.get(DRAFT_ID)).toMatchObject({
        draftId: DRAFT_ID,
        surveyId: "s1",
        fingerprint: "f2",
        syncedRevision: 1,
      });
    });

    it("makes the draft wait for review when another device sent it", async () => {
      const { store, map } = await setupLinked({
        status: "in_review",
        fingerprint: "f1",
      });

      const pulled = await store.pullFromAccount?.(DRAFT_ID);

      expect(pulled).toMatchObject({ status: "in_review", revision: 2 });
      expect(map.get(DRAFT_ID)).toMatchObject({ status: "in_review" });
    });

    it("takes nothing when the copy is as this browser left it", async () => {
      const { store, remote } = await setupLinked({
        status: "draft",
        fingerprint: "f1",
      });

      await expect(store.pullFromAccount?.(DRAFT_ID)).resolves.toBeUndefined();
      expect(remote.read).not.toHaveBeenCalled();
    });

    it("takes nothing over changes the account lacks, unless forced", async () => {
      const { store, local, remote } = await setupLinked();
      await local.save(createTestDraft(), 0);

      await expect(store.pullFromAccount?.(DRAFT_ID)).resolves.toBeUndefined();
      expect(remote.read).not.toHaveBeenCalled();

      await expect(
        store.pullFromAccount?.(DRAFT_ID, true),
      ).resolves.toMatchObject({ copies: pulledContent().copies });
    });

    it("takes nothing over what the copy leaves out, unless forced", async () => {
      const { store, remote, map } = await setupLinked();
      map.set(
        DRAFT_ID,
        link({
          status: "draft",
          sent: SENT,
          fingerprint: "f1",
          syncedRevision: 0,
          accountId: "account-1",
          isPartial: true,
        }),
      );

      await expect(store.pullFromAccount?.(DRAFT_ID)).resolves.toBeUndefined();
      expect(remote.read).not.toHaveBeenCalled();

      await expect(
        store.pullFromAccount?.(DRAFT_ID, true),
      ).resolves.toMatchObject({ copies: pulledContent().copies });
      expect(map.get(DRAFT_ID)?.accountId).toBe("account-1");
      expect(map.get(DRAFT_ID)?.isPartial).toBeUndefined();
    });

    it("does not hold up a draft that opens while the account's version is slow", async () => {
      vi.useFakeTimers();
      const { store, remote } = await setupLinked();
      remote.read.mockReturnValue(new Promise(() => undefined));

      const pulling = store.pullFromAccount?.(DRAFT_ID);
      await vi.advanceTimersByTimeAsync(ACCOUNT_PULL_TIMEOUT_MS);

      await expect(pulling).resolves.toBeUndefined();
    });

    it("takes nothing when the account cannot be read", async () => {
      const { store, remote } = await setupLinked();
      remote.read.mockResolvedValue(failure("unreachable"));

      await expect(store.pullFromAccount?.(DRAFT_ID)).resolves.toBeUndefined();
    });

    it("takes nothing for a draft without a trusted copy", async () => {
      const { store, map } = await setup();

      await expect(store.pullFromAccount?.(DRAFT_ID)).resolves.toBeUndefined();

      map.set(DRAFT_ID, link({ status: "draft", sent: null }));

      await expect(
        store.pullFromAccount?.(DRAFT_ID, true),
      ).resolves.toBeUndefined();
    });
  });
});
