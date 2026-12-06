import type { QuizDraftStore } from "@/types/draft-store";

import { createBrowserDraftStore } from "./createBrowserDraftStore";

let shared: { store: QuizDraftStore; isPersistent: boolean } | undefined;

// The one draft store of the app, made on the first call. Every editor page
// (the author's list, a new quiz, a draft) takes it from here, so they see
// the same drafts - also where the browser has no IndexedDB and the store
// lives in memory only. `isPersistent` false: nothing outlives the tab.
//
// This is the only place that picks the store: the API's adapter replaces the
// browser's here at integration.
export const getDraftStore = (): {
  store: QuizDraftStore;
  isPersistent: boolean;
} => {
  shared ??= createBrowserDraftStore();
  return shared;
};
