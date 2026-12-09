import { createStore, type StoreApi } from "zustand";
import { persist } from "zustand/middleware";

import {
  SURVEY_SESSION_CONFIG,
  SURVEY_SESSION_VERSION,
} from "@/constants/survey";
import type { Survey, SurveySession, SurveySessionStore } from "@/types/survey";
import { getSafeLocalStorage } from "@/utils/storage/getSafeLocalStorage";
import { getSafeSessionStorage } from "@/utils/storage/getSafeSessionStorage";
import { takeHandedOverAnswerInto } from "@/utils/survey/hand-over/takeHandedOverAnswerInto";

import { createStampedStorage } from "./createStampedStorage";
import { getSessionStorageKey } from "./getSessionStorageKey";
import { getSurveyFingerprint } from "./getSurveyFingerprint";
import { readStoredSession } from "./readStoredSession";
import { restoreSession } from "./restoreSession";

const stores = new Map<string, SurveySessionStore>();

// One store per quiz identifier, for as long as the page lives: a quiz read
// again in another language finds the session it had.
//
// The session is restored here, once, from the record of the quiz - and not by
// the middleware, which only writes: every change goes to the storage kept
// for good at once, without the e-mail and the result state, stamped with the
// time and the fingerprint of the quiz. A record that cannot be read, has
// expired or is for another version of the quiz is dropped and the quiz starts
// over (`readStoredSession`). When the browser refuses storage, or a change
// cannot be written, the session lives in memory.
//
// The store holds the session as it was last written. It is not fitted again
// when the quiz is read again: `useSurveySession` does that for the quiz it is
// handed, and a caller that reads the store by itself uses `fitSession`.
//
// The store also says whether the session it started with was read from
// storage: `restoredSession` is that session, and is absent for a session
// created on this page. The identifier of a new session is random, so a
// session with the identifier of the record is the record.
//
// An answer to the first question that another page handed over - the home
// page asks the identity quiz's first one - is taken whenever the store is
// asked for, so it reaches a store made earlier on this page as well.
export const getSurveySessionStore = (survey: Survey): SurveySessionStore => {
  const knownStore = stores.get(survey.id);

  if (knownStore) return takeHandedOverAnswerInto(knownStore, survey);

  const name = getSessionStorageKey(survey.id);
  const textStorage = getSafeLocalStorage();
  const fingerprint = getSurveyFingerprint(survey);
  const storage = textStorage
    ? createStampedStorage(textStorage, fingerprint)
    : undefined;
  const stored = textStorage
    ? readStoredSession({
        surveyId: survey.id,
        fingerprint,
        now: Date.now(),
        local: textStorage,
        tab: getSafeSessionStorage(),
      })
    : undefined;
  const session = restoreSession(survey, stored, SURVEY_SESSION_CONFIG);
  const sessionStore: StoreApi<SurveySession> = storage
    ? createStore<SurveySession>()(
        persist(() => session, {
          name,
          version: SURVEY_SESSION_VERSION,
          storage,
          partialize: ({ email, resultState, ...storedSession }) =>
            storedSession,
          skipHydration: true,
        }),
      )
    : createStore<SurveySession>()(() => session);
  const store: SurveySessionStore = Object.assign(sessionStore, {
    restoredSession: stored?.state?.id === session.id ? session : undefined,
  });

  stores.set(survey.id, store);

  return takeHandedOverAnswerInto(store, survey);
};
