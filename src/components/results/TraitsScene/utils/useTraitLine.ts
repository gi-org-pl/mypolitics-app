import { plural } from "@lingui/core/macro";
import { useLingui } from "@lingui/react/macro";

import { SAMPLE_ANSWER_MAX_POINTS } from "@/constants/module-scene";

// What the scene says: the rule before the first answer, then whether the
// trait is there, and how many questions stand in its way.
export const useTraitLine = (
  points: readonly number[],
  isAnswered: boolean,
): string => {
  const { t } = useLingui();
  const short = points.filter((value) => value < SAMPLE_ANSWER_MAX_POINTS);

  if (!isAnswered)
    return t`Cecha wymaga kompletu punktów w każdym swoim pytaniu.`;

  return short.length === 0
    ? t`Komplet punktów - cecha zdobyta.`
    : t`${plural(short.length, {
        one: "Brakuje kompletu w # pytaniu",
        few: "Brakuje kompletu w # pytaniach",
        many: "Brakuje kompletu w # pytaniach",
        other: "Brakuje kompletu w # pytania",
      })}, więc cechy nie ma.`;
};
