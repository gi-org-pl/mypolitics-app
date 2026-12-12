import type { Page } from "@playwright/test";

// The browser's draft store as the app opens it: the database, its version
// and its two object stores (src/constants/draft-store.ts and
// src/services/draft-store/client/createLocalDraftStore.ts).
const DATABASE = { name: "mypolitics-quiz-drafts", version: 1 };

// Puts drafts into the browser's store of the app's origin, as if the author
// had made them in this browser. The page has to be on the app first.
export const seedDrafts = async (page: Page, drafts: readonly object[]) => {
  // The caller navigates next. WebKit aborts a goto made while the page it
  // leaves is still fetching ("interrupted by another navigation"): let the
  // page settle first.
  await page.waitForLoadState("networkidle");
  await page.evaluate(
    async ({ database, documents }) => {
      const db = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(database.name, database.version);

        request.onupgradeneeded = () => {
          request.result.createObjectStore("drafts", { keyPath: "id" });
          request.result
            .createObjectStore("assets", { keyPath: "id" })
            .createIndex("byDraft", "draftId");
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });

      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction("drafts", "readwrite");

        for (const document of documents) {
          transaction.objectStore("drafts").put({
            id: (document as { id: string }).id,
            document,
            updatedAt: new Date().toISOString(),
          });
        }
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
      });
      db.close();
    },
    { database: DATABASE, documents: drafts },
  );
};
