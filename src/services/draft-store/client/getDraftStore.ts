import { getOwnerQuizzesHttp } from "@/services/owner-quizzes/client/getOwnerQuizzesHttp";
import type { QuizDraftStore } from "@/types/draft-store";

import { createBrowserDraftStore } from "./createBrowserDraftStore";
import { createPublicationLinks } from "./createPublicationLinks";
import { createPublishingDraftStore } from "./createPublishingDraftStore";
import { createSurveyApiRemote } from "./createSurveyApiRemote";

let shared: { store: QuizDraftStore; isPersistent: boolean } | undefined;

// The one draft store of the app, made on the first call. Every editor page
// (the author's list, a new quiz, a draft) takes it from here, so they see
// the same drafts - also where the browser has no IndexedDB and the store
// lives in memory only. `isPersistent` false: nothing outlives the tab.
//
// This is the only place that picks the store: the drafts stay in the
// browser, and a draft sent for review gets a copy on the API through the
// account's client. A store that keeps drafts on the API replaces this one
// here.
export const getDraftStore = (): {
  store: QuizDraftStore;
  isPersistent: boolean;
} => {
  if (!shared) {
    const browser = createBrowserDraftStore();

    shared = {
      store: createPublishingDraftStore(
        browser.store,
        createSurveyApiRemote(getOwnerQuizzesHttp()),
        createPublicationLinks(),
      ),
      isPersistent: browser.isPersistent,
    };
  }

  return shared;
};
