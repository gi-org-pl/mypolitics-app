import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { useUnansweredNote } from "@/utils/module-scene/answers/useUnansweredNote";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";

import type { TraitView } from "../TraitsScene.types";
import { isFullAnswer } from "./isFullAnswer";

interface TraitWords {
  verdict: string;
  rule: string;
  ringLabel: string;
}

// What the scene says of a trait: whether the result has it, the rule with
// how far the result meets it, and what the ring shows. The person is spoken
// to only over their own result.
export const useTraitWords = (
  { orientation: { name }, isEarned, parts }: TraitView,
  source: ResultSource | null,
): TraitWords => {
  const { t } = useLingui();
  const unansweredNote = useUnansweredNote(source);
  const isOwn = Boolean(source?.isOwn);
  const full = parts.filter(isFullAnswer).length;
  const total = parts.length;
  const rule = t`Cecha wymaga kompletu punktów w każdym pytaniu.`;
  const earnedVerdict = isOwn ? t`Masz tę cechę` : t`Ten wynik ma tę cechę`;
  const missedVerdict = isOwn
    ? t`Nie masz tej cechy`
    : t`Ten wynik nie ma tej cechy`;
  const verdict = isEarned ? earnedVerdict : missedVerdict;

  if (total === 0)
    return {
      verdict,
      rule: unansweredNote ? `${rule} ${unansweredNote}` : rule,
      ringLabel: name,
    };

  const reach = isOwn
    ? t`${plural(total, {
        one: `Masz go w ${full} z # pytaniu.`,
        few: `Masz go w ${full} z # pytaniach.`,
        many: `Masz go w ${full} z # pytaniach.`,
        other: `Masz go w ${full} z # pytaniach.`,
      })}`
    : t`${plural(total, {
        one: `Komplet jest w ${full} z # pytania.`,
        few: `Komplet jest w ${full} z # pytań.`,
        many: `Komplet jest w ${full} z # pytań.`,
        other: `Komplet jest w ${full} z # pytań.`,
      })}`;

  return {
    verdict,
    rule: `${rule} ${reach}`,
    ringLabel: t`${name}: komplet punktów w ${full} z ${total} pytań`,
  };
};
