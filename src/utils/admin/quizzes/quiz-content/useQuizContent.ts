import { useCallback, useEffect, useState } from "react";

import { readSurveyFromApi } from "@/services/draft-store/utils/api-import/readSurveyFromApi";
import type { QuizContentState } from "@/types/admin";

interface Reading {
  key: string; // the quiz and the attempt the state belongs to
  state: QuizContentState;
}

// The whole content of a quiz in any status and every language it has, as a
// draft that is stored nowhere. The API gives a quiz by its UUID to anyone,
// whatever its status, so no session is needed. `retry` reads it again; an
// answer of an earlier reading, or of another quiz, is dropped.
export const useQuizContent = (
  surveyId: string,
  read: typeof readSurveyFromApi = readSurveyFromApi,
) => {
  const [attempt, setAttempt] = useState(0);
  const [reading, setReading] = useState<Reading>();
  const key = `${surveyId}#${attempt}`;

  useEffect(() => {
    let isCurrent = true;
    const settle = (state: QuizContentState) => {
      if (isCurrent) setReading({ key, state });
    };

    read(surveyId).then(
      (result) =>
        settle(
          result.ok
            ? { kind: "ready", draft: result.draft }
            : { kind: result.error },
        ),
      () => settle({ kind: "failed" }),
    );

    return () => {
      isCurrent = false;
    };
  }, [key, read, surveyId]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  const content: QuizContentState =
    reading?.key === key ? reading.state : { kind: "loading" };

  return { content, retry };
};
