import type { Page } from "@playwright/test";

// The browser's links between drafts and their copies on the account, as the
// app opens them (src/constants/draft-store.ts and
// src/services/draft-store/client/createPublicationLinks.ts).
const DATABASE = { name: "mypolitics-quiz-publications", version: 1 };

// Links a draft of this browser to a draft the account keeps of it, as saving
// it to the account does. Comes after `seedDrafts`, on the page it leaves.
export const seedAccountCopy = (
  page: Page,
  { draftId, surveyId }: { draftId: string; surveyId: string },
) =>
  page.evaluate(
    async ({ database, link }) => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(database.name, database.version);

        request.onupgradeneeded = () => {
          request.result.createObjectStore("links", { keyPath: "draftId" });
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });

      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction("links", "readwrite");

        transaction.objectStore("links").put(link);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
      });
      db.close();
    },
    {
      database: DATABASE,
      link: {
        draftId,
        surveyId,
        status: "draft",
        isPublic: false,
        sent: null,
        ids: {},
        questionIds: {},
        sectionIds: {},
        orphanedSurveyIds: [],
      },
    },
  );
