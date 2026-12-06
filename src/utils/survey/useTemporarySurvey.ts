import { useLingui } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";

import { getTemporaryQuizSurvey } from "@/services/api/client/getTemporaryQuizSurvey";
import {
  type SurveyLoadResult,
  type SurveyLoadState,
  SurveyLoadStatus,
} from "@/types/survey";

const LOADING: SurveyLoadState = { status: SurveyLoadStatus.Loading };
const NOT_FOUND: SurveyLoadState = { status: SurveyLoadStatus.NotFound };

// TEMPORARY (#538): the quiz of a slug from the temporary quiz data, read
// once per visit, language and retry, like `useSurvey`. With no slug there is
// nothing to read.
export const useTemporarySurvey = (
  slug?: string,
): { load: SurveyLoadState; retry: () => void } => {
  const { i18n } = useLingui();
  const language = i18n.locale;
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<{ key: string; result: SurveyLoadResult }>();
  const key = JSON.stringify([slug, language, attempt]);

  useEffect(() => {
    if (slug === undefined) return;

    let isLeft = false;

    getTemporaryQuizSurvey(slug, language).then((result) => {
      if (!isLeft) setRead({ key, result });
    });

    return () => {
      isLeft = true;
    };
  }, [slug, language, key]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  if (slug === undefined) return { load: NOT_FOUND, retry };

  return { load: read?.key === key ? read.result : LOADING, retry };
};
