import type { QuizDraftStore } from "@/types/draft-store";

import { createLocalDraftStore } from "./createLocalDraftStore";
import { createMemoryDraftStore } from "./createMemoryDraftStore";

// The store the editor uses before it talks to the API: the browser's
// database, or - where the browser offers none - a store in memory, with
// `isPersistent` false so the editor can say that nothing will be kept.
export const createBrowserDraftStore = (): {
  store: QuizDraftStore;
  isPersistent: boolean;
} =>
  typeof indexedDB === "undefined"
    ? { store: createMemoryDraftStore(), isPersistent: false }
    : { store: createLocalDraftStore(), isPersistent: true };
