import { createStore } from "zustand";

import type { Survey, SurveySession, SurveySessionStore } from "@/types/survey";

import { createSession } from "./createSession";

// The store of a session that is kept in memory only, for a local run of the
// questionnaire (`LocalSessionContext`): a brand-new session every time, with
// nothing read from or written to the storage of the tab.
export const createLocalSessionStore = (survey: Survey): SurveySessionStore =>
  createStore<SurveySession>()(() => createSession(survey));
