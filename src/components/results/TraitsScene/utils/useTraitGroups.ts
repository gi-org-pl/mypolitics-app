import { useLingui } from "@lingui/react/macro";

import type {
  AnswerGroup,
  AnswerItem,
  OrientationAnswer,
} from "@/types/module-scene";

import { isFullAnswer } from "./isFullAnswer";

// The questions of a trait in two groups: first the ones that keep it away,
// each with the answer that would have given all of its points, then the ones
// that gave them.
export const useTraitGroups = (
  parts: readonly OrientationAnswer[],
): AnswerGroup[] => {
  const { t, i18n } = useLingui();
  const toNumber = (value: number) =>
    i18n.number(value, { maximumFractionDigits: 2 });
  const toItem = (part: OrientationAnswer): AnswerItem => {
    const { questionId, thesis, answer, kind, best } = part;
    const points = toNumber(part.points);
    const maximum = toNumber(part.maximum);

    return {
      id: questionId,
      thesis,
      answer,
      kind,
      effect: t`${points} z ${maximum} pkt`,
      note: best && !isFullAnswer(part) ? t`Komplet daje: ${best}` : undefined,
    };
  };

  return [
    {
      id: "short",
      title: t`Bez kompletu punktów`,
      items: parts.filter((part) => !isFullAnswer(part)).map(toItem),
    },
    {
      id: "full",
      title: t`Z kompletem punktów`,
      items: parts.filter(isFullAnswer).map(toItem),
    },
  ];
};
