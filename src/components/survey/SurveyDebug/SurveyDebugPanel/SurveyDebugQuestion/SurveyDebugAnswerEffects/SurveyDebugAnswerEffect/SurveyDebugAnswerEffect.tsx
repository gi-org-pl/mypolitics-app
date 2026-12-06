import { Trans } from "@lingui/react/macro";

import type { SurveyDebugAnswerEffectProps } from "./SurveyDebugAnswerEffect.types";

// One possible answer as a row: its identifier, its text, its weight and the
// orientations it gives that weight to.
export const SurveyDebugAnswerEffect = ({
  effect: { answer, orientations },
}: SurveyDebugAnswerEffectProps) => {
  const weight = answer.weight;
  const names = orientations.map(({ id, name }) => name ?? id).join(", ");

  return (
    <li className="wrap-break-word rounded-xl bg-gi-ash p-2">
      <code className="text-xs">{answer.id}</code> {answer.text}{" "}
      <span className="text-gi-gray">
        {names === "" ? (
          <Trans>(waga {weight}: brak orientacji)</Trans>
        ) : (
          <Trans>
            (waga {weight}: {names})
          </Trans>
        )}
      </span>
    </li>
  );
};
