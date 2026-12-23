import { type DBSchema, type IDBPDatabase, openDB } from "idb";

import {
  PUBLICATION_DB_NAME,
  PUBLICATION_DB_VERSION,
} from "@/constants/draft-store";
import type { PublicationLink, PublicationLinks } from "@/types/survey-publish";

interface PublicationDatabase extends DBSchema {
  links: { key: string; value: PublicationLink };
}

// The links between drafts and their copies on the API, kept in a database
// of their own beside the drafts, so the draft's document (schema v1) does
// not change. Where the browser has no IndexedDB they live in memory, like
// the drafts themselves.
export const createPublicationLinks = (
  dbName: string = PUBLICATION_DB_NAME,
): PublicationLinks => {
  if (typeof indexedDB === "undefined") {
    const links = new Map<string, PublicationLink>();

    return {
      get: async (draftId) => links.get(draftId),
      put: async (link) => {
        links.set(link.draftId, link);
      },
      remove: async (draftId) => {
        links.delete(draftId);
      },
      list: async () => [...links.values()],
    };
  }

  let database: Promise<IDBPDatabase<PublicationDatabase>> | undefined;

  // Opened once; an open that fails, or a connection the browser closes on its
  // own, is not kept, so the next call opens again.
  const open = () => {
    database ??= openDB<PublicationDatabase>(dbName, PUBLICATION_DB_VERSION, {
      upgrade(db) {
        db.createObjectStore("links", { keyPath: "draftId" });
      },
      terminated() {
        database = undefined;
      },
    }).catch((error: unknown) => {
      database = undefined;
      throw error;
    });

    return database;
  };

  return {
    get: async (draftId) => (await open()).get("links", draftId),
    put: async (link) => {
      await (await open()).put("links", link);
    },
    remove: async (draftId) => {
      await (await open()).delete("links", draftId);
    },
    list: async () => (await open()).getAll("links"),
  };
};
