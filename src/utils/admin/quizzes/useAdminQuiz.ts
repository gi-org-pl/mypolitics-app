import { useCallback, useEffect, useState } from "react";

import { getAdminHttpClient } from "@/services/admin/client/getAdminHttpClient";
import type {
  AdminQuizState,
  SurveyStatusChange,
  SurveyType,
} from "@/types/admin";

import { readAdminQuiz } from "./readAdminQuiz";

type AdminQuizLoader = (
  surveyId: string,
  language: string,
  signal: AbortSignal,
) => Promise<Exclude<AdminQuizState, { kind: "loading" }>>;

const readQuiz: AdminQuizLoader = (surveyId, language, signal) =>
  readAdminQuiz(getAdminHttpClient(), surveyId, language, signal);

// A quiz for its review, read once per visit, per language and per reload.
// A move of this visit changes the status (and the note) in place, and a new
// owner the owner, and a quiz made public its visibility, without reading the
// quiz again. A reading that is left is cancelled.
export const useAdminQuiz = (
  surveyId: string,
  language: string,
  load: AdminQuizLoader = readQuiz,
): {
  state: AdminQuizState;
  reload: () => void;
  applyChange: (change: SurveyStatusChange) => void;
  applyType: (type: SurveyType) => void; // the type an admin saved
  applyOwner: (ownerAccountId: string | undefined) => void;
  applyPublic: () => void;
} => {
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{ key: string; state: AdminQuizState }>();
  const key = `${surveyId}|${language}|${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    load(surveyId, language, controller.signal).then((state) => {
      if (!controller.signal.aborted)
        setRead({ key: `${surveyId}|${language}|${attempt}`, state });
    });

    return () => controller.abort();
  }, [load, surveyId, language, attempt]);

  const reload = useCallback(() => setAttempt((count) => count + 1), []);

  const applyChange = useCallback((change: SurveyStatusChange) => {
    setRead((current) =>
      current?.state.kind === "ready"
        ? {
            ...current,
            state: {
              ...current.state,
              status: change.status,
              reviewNote: change.reviewNote,
            },
          }
        : current,
    );
  }, []);

  const applyType = useCallback((type: SurveyType) => {
    setRead((current) =>
      current?.state.kind === "ready"
        ? { ...current, state: { ...current.state, type } }
        : current,
    );
  }, []);

  const applyOwner = useCallback((ownerAccountId: string | undefined) => {
    setRead((current) =>
      current?.state.kind === "ready"
        ? { ...current, state: { ...current.state, ownerAccountId } }
        : current,
    );
  }, []);

  const applyPublic = useCallback(() => {
    setRead((current) =>
      current?.state.kind === "ready"
        ? {
            ...current,
            state: {
              ...current.state,
              details: { ...current.state.details, isPublic: true },
            },
          }
        : current,
    );
  }, []);

  return {
    state: read?.key === key ? read.state : { kind: "loading" },
    reload,
    applyChange,
    applyType,
    applyOwner,
    applyPublic,
  };
};
