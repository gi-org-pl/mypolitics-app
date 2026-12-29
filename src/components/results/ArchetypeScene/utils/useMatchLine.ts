import { useLingui } from "@lingui/react/macro";

import { MATCH_FROM, PARTIAL_MATCH_FROM } from "@/constants/results";
import { getMatchBand } from "@/utils/results/getMatchBand";

// What the scene says: the rule before the first answer, then what the
// percent means now.
export const useMatchLine = (value: number, isAnswered: boolean): string => {
  const { t } = useLingui();

  if (!isAnswered)
    return t`Im więcej wspólnych odpowiedzi, tym bliższe dopasowanie.`;

  switch (getMatchBand(value)) {
    case "match":
      return t`Od ${MATCH_FROM}% to już pełne dopasowanie.`;
    case "partial":
      return t`Od ${PARTIAL_MATCH_FROM}% dopasowanie jest częściowe.`;
    default:
      return t`Poniżej ${PARTIAL_MATCH_FROM}% to jeszcze nie dopasowanie.`;
  }
};
