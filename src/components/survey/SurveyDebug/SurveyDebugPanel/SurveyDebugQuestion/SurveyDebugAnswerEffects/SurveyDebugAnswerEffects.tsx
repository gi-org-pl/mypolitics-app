import { Trans, useLingui } from "@lingui/react/macro";

import type { SurveyDebugAnswerEffectsProps } from "./SurveyDebugAnswerEffects.types";

// Every possible answer of a question with its identifier, its weight and the
// orientations it gives that weight to.
export const SurveyDebugAnswerEffects = ({
  effects,
}: SurveyDebugAnswerEffectsProps) => {
  const { t } = useLingui();

  return (
    <ul
      aria-label={t`Odpowiedzi i ich efekty`}
      className="flex flex-col gap-1.5"
    >
      {effects.map(({ answer, orientations }) => {
        const weight = answer.weight;
        const names = orientations.map(({ id, name }) => name ?? id).join(", ");

        return (
          <li
            key={answer.id}
            className="wrap-break-word rounded-xl bg-gi-ash p-2"
          >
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
      })}
    </ul>
  );
};
