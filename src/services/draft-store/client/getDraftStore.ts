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
// This is the only place that picks the store: the drafts are kept in the
// browser, and a signed-in creator's account keeps a copy of each as it is
// edited and when it is sent for review, through the account's client.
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
