import { useLingui } from "@lingui/react/macro";

import type { RankedResult } from "@/types/module-scene";

// What a scene says of one result of a ranking: its place, and what its
// percent is a part of.
export const useResultWords = (
  { name, value, place, isTied }: RankedResult,
  isOwn = false,
): { placeText: string; shareText: string } => {
  const { t } = useLingui();
  const percent = Math.round(value);

  return {
    placeText: isTied
      ? t`${place}. miejsce ex aequo: ${name}`
      : t`${place}. miejsce: ${name}`,
    shareText: isOwn
      ? t`Twoje odpowiedzi dały ${percent}% możliwych punktów.`
      : t`Odpowiedzi dały ${percent}% możliwych punktów.`,
  };
};
