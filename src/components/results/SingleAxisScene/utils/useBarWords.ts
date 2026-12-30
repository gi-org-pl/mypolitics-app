import { useLingui } from "@lingui/react/macro";

import type { ResultEntry } from "@/types/results";
import { useUnansweredNote } from "@/utils/module-scene/answers/useUnansweredNote";
import { getOwnValue } from "@/utils/module-scene/getOwnValue";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { hasOrientationTitle } from "@/utils/results/hasOrientationTitle";
import { isAxisEmphasised } from "@/utils/results/isAxisEmphasised";

// What the scene says of a bar: its percent and what it is a part of, and,
// where the author put a line on it, what the line does to the title.
export const useBarWords = (
  entry: ResultEntry,
  marker: number | false,
  source: ResultSource | null,
): { verdict: string; rule: string } => {
  const { t } = useLingui();
  const unansweredNote = useUnansweredNote(source);
  const value = Math.round(getOwnValue(entry));
  const lineRule = isAxisEmphasised(entry, marker)
    ? t`Wynik sięga linii, dlatego nazwa ma kolor.`
    : t`Wynik nie sięga linii, dlatego nazwa nie ma koloru.`;
  const hasLine = marker !== false && hasOrientationTitle(entry.orientation);

  return {
    verdict: t`${value}% możliwych punktów`,
    rule: [
      source?.isOwn ? t`Tyle dały Twoje odpowiedzi.` : t`Tyle dały odpowiedzi.`,
      hasLine && lineRule,
      unansweredNote,
    ]
      .filter(Boolean)
      .join(" "),
  };
};
