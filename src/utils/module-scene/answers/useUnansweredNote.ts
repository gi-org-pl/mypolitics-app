import { useLingui } from "@lingui/react/macro";

import type { ResultSource } from "@/utils/module-scene/resultSourceContext";

// Why a dialog over a real result can show no more than its scores: a result
// can be saved without its answers. Nothing to say of any other.
export const useUnansweredNote = (source: ResultSource | null): string => {
  const { t } = useLingui();

  return source?.result.answers.length === 0
    ? t`Ten wynik nie ma zapisanych odpowiedzi.`
    : "";
};
