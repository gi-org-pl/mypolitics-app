import { useLingui } from "@lingui/react/macro";

import { DEFAULT_AXIS_SCALE } from "@/constants/axis";
import type { AxisScale } from "@/types/axis";
import type { PoleSide, PoleValues } from "@/types/module-scene";
import { useUnansweredNote } from "@/utils/module-scene/answers/useUnansweredNote";
import type { ResultSource } from "@/utils/module-scene/resultSourceContext";
import { getShownAxisLead } from "@/utils/results/getShownAxisLead";

interface AxisReading {
  names: Record<PoleSide, string>;
  own: PoleValues;
  scale?: AxisScale;
  source: ResultSource | null;
}

// What the scene says of an axis: the side that leads, which sides got
// points, and how the two percents are to be read on the scale of the bar.
// The person is spoken to only over their own result.
export const useAxisWords = ({
  names,
  own: { start, end },
  scale = DEFAULT_AXIS_SCALE,
  source,
}: AxisReading): { verdict: string; rule: string } => {
  const { t } = useLingui();
  const unansweredNote = useUnansweredNote(source);
  const isOwn = Boolean(source?.isOwn);
  const withNote = (...sentences: string[]) =>
    [...sentences, unansweredNote].filter(Boolean).join(" ");

  if (start === 0 && end === 0)
    return {
      verdict: t`Brak punktów`,
      rule: withNote(
        isOwn
          ? t`Twoje odpowiedzi nie dały punktów żadnej stronie.`
          : t`Odpowiedzi nie dały punktów żadnej stronie.`,
      ),
    };

  const lead = getShownAxisLead(start, end, scale);
  const name = lead && names[lead];
  const verdict = name ? t`Przewaga: ${name}` : t`Remis`;

  if (start === 0 || end === 0)
    return {
      verdict,
      rule: withNote(
        isOwn
          ? t`Twoje odpowiedzi dały punkty tylko jednej stronie.`
          : t`Odpowiedzi dały punkty tylko jednej stronie.`,
      ),
    };

  return {
    verdict,
    rule: withNote(
      isOwn
        ? t`Twoje odpowiedzi dały punkty obu stronom.`
        : t`Odpowiedzi dały punkty obu stronom.`,
      scale === "separate"
        ? t`Każda strona liczy się osobno, więc procenty nie muszą dać razem 100%.`
        : t`Pasek pokazuje proporcję między nimi.`,
    ),
  };
};
