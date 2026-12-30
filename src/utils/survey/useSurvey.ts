import { useLingui } from "@lingui/react";
import { useCallback, useEffect, useState } from "react";

import type { ApiRequestOptions } from "@/types/api";
import {
  type SurveyLoadResult,
  type SurveyLoadState,
  SurveyLoadStatus,
} from "@/types/survey";

interface SurveyRead {
  key: string; // which reading the result belongs to
  result: SurveyLoadResult;
}

// How a quiz is read from what names it, its identifier or a slug (`getQuiz`).
export type SurveyReader = (
  key: string,
  language: string,
  options?: ApiRequestOptions,
) => Promise<SurveyLoadResult>;

const LOADING: SurveyLoadState = { status: SurveyLoadStatus.Loading };
const NOT_FOUND: SurveyLoadState = { status: SurveyLoadStatus.NotFound };

// The quiz `reader` finds by `target`, read once per visit, language and
// retry. Nothing is kept between visits. A result is shown only for the
// reading it belongs to, so a change of the language or a retry is loading
// from the same render on. A reading that is left is cancelled and its result
// ignored. With nothing to read by there is nothing to read.
export const useSurvey = (
  target: string | undefined,
  reader: SurveyReader,
): { load: SurveyLoadState; retry: () => void } => {
  const { i18n } = useLingui();
  const language = i18n.locale;
  const [attempt, setAttempt] = useState(0);
  const [read, setRead] = useState<SurveyRead>();
  const key = JSON.stringify([target, language, attempt]);

  useEffect(() => {
    if (target === undefined) return;

    const controller = new AbortController();

    reader(target, language, { signal: controller.signal }).then((result) => {
      if (!controller.signal.aborted) {
        setRead({ key, result });
      }
    });

    return () => controller.abort();
  }, [target, language, key, reader]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  if (target === undefined) {
    return { load: NOT_FOUND, retry };
  }

  return { load: read?.key === key ? read.result : LOADING, retry };
};
