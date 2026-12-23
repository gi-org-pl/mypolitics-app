import "fake-indexeddb/auto";

import { openDB } from "idb";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { PublicationLink } from "@/types/survey-publish";
import { closeOpenedDatabases } from "@/utils/vitest/draft-store/closeOpenedDatabases";

import { createPublicationLinks } from "./createPublicationLinks";

vi.mock("idb", async (importOriginal) => {
  const actual = await importOriginal<typeof import("idb")>();

  return { ...actual, openDB: vi.fn(actual.openDB) };
});

const link = (draftId: string, surveyId = `s-${draftId}`): PublicationLink => ({
  draftId,
  surveyId,
  status: "in_review",
  isPublic: false,
  sent: null,
  ids: { c1: "x" },
  questionIds: {},
  sectionIds: {},
  orphanedSurveyIds: [],
});

let database = 0;
const dbName = () => `publications-test-${(database += 1)}`;

describe("createPublicationLinks()", () => {
  afterEach(() => {
    vi.mocked(openDB).mockClear();
    vi.unstubAllGlobals();
  });

  describe("given a browser with IndexedDB", () => {
    it("keeps a link per draft and reads it back", async () => {
      const links = createPublicationLinks(dbName());

      await links.put(link("d1"));
      await links.put(link("d2"));

      expect(await links.get("d1")).toEqual(link("d1"));
      expect(await links.get("missing")).toBeUndefined();
      expect((await links.list()).map(({ draftId }) => draftId).sort()).toEqual(
        ["d1", "d2"],
      );
    });

    it("replaces the link of a draft that is put again", async () => {
      const links = createPublicationLinks(dbName());

      await links.put(link("d1", "first"));
      await links.put(link("d1", "second"));

      expect(await links.list()).toEqual([link("d1", "second")]);
    });

    it("removes a link", async () => {
      const links = createPublicationLinks(dbName());

      await links.put(link("d1"));
      await links.remove("d1");

      expect(await links.get("d1")).toBeUndefined();
    });

    it("keeps the links in the database, for the next instance", async () => {
      const name = dbName();

      await createPublicationLinks(name).put(link("d1"));

      expect(await createPublicationLinks(name).get("d1")).toEqual(link("d1"));
    });

    it("opens the database once for any number of calls", async () => {
      const links = createPublicationLinks(dbName());

      await links.put(link("d1"));
      await links.get("d1");
      await links.list();

      expect(openDB).toHaveBeenCalledTimes(1);
    });

    it("uses the database of the app when given no name", async () => {
      await createPublicationLinks().list();

      expect(openDB).toHaveBeenCalledWith(
        "mypolitics-quiz-publications",
        1,
        expect.anything(),
      );
    });
  });

  describe("given a database that fails to open", () => {
    it("rejects, and opens again on the next call", async () => {
      vi.mocked(openDB).mockRejectedValueOnce(new Error("blocked"));
      const links = createPublicationLinks(dbName());

      await expect(links.get("d1")).rejects.toThrow("blocked");
      await links.put(link("d1"));

      expect(await links.get("d1")).toEqual(link("d1"));
      expect(openDB).toHaveBeenCalledTimes(2);
    });
  });

  describe("given a browser that closes the database while it is in use", () => {
    it("opens it again and still has the links", async () => {
      const open = vi.spyOn(indexedDB, "open");
      const links = createPublicationLinks(dbName());

      await links.put(link("d1"));
      await closeOpenedDatabases(open);

      expect(await links.get("d1")).toEqual(link("d1"));
      expect(openDB).toHaveBeenCalledTimes(2);

      open.mockRestore();
    });
  });

  describe("given a browser without IndexedDB", () => {
    it("keeps the links in memory", async () => {
      vi.stubGlobal("indexedDB", undefined);
      const links = createPublicationLinks(dbName());

      await links.put(link("d1"));
      await links.put(link("d2"));
      await links.remove("d2");

      expect(await links.get("d1")).toEqual(link("d1"));
      expect(await links.get("d2")).toBeUndefined();
      expect(await links.list()).toEqual([link("d1")]);
      expect(openDB).not.toHaveBeenCalled();
    });

    it("gives each instance links of its own", async () => {
      vi.stubGlobal("indexedDB", undefined);

      await createPublicationLinks().put(link("d1"));

      expect(await createPublicationLinks().list()).toEqual([]);
    });
  });
});
