import { forceCloseDatabase } from "fake-indexeddb";
import type { MockInstance } from "vitest";

// Closes every connection the spied `indexedDB.open` has given out, the way a
// browser does on its own - its storage failed, or the data of the site was
// cleared - and waits until each connection has been told.
export const closeOpenedDatabases = async (
  open: MockInstance<IDBFactory["open"]>,
): Promise<void> => {
  const databases = open.mock.results.map(
    ({ value }) => (value as IDBOpenDBRequest).result,
  );

  await Promise.all(
    databases.map(
      (database) =>
        new Promise<void>((resolve) => {
          database.addEventListener("close", () => resolve(), { once: true });
          // The package types the parameter as the class, not its instance.
          forceCloseDatabase(database as unknown as typeof IDBDatabase);
        }),
    ),
  );
};
